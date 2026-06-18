import numpy as np
import scipy.signal as signal
import scipy.io.wavfile as wavfile
import scipy.ndimage as ndimage
import os

# Configuration constants
DEFAULT_FS = 16000  # Target sample rate (16 kHz mono)
NPERSEG = 1024      # FFT window size (64 ms)
NOVERLAP = 512      # FFT overlap (32 ms)
TIME_STEP = (NPERSEG - NOVERLAP) / DEFAULT_FS  # 0.032 seconds (32 ms) per time step

# Combinatorial hashing constants
MIN_DELTA_T = 3     # Min time difference between peaks (~100 ms)
MAX_DELTA_T = 30    # Max time difference between peaks (~1 s)
TARGET_PEAK_LIMIT = 5  # Max target peaks per anchor peak to control hash density

def get_spectrogram(data: np.ndarray, fs: int):
    """Computes log-spectrogram of mono audio data."""
    # Compute spectrogram
    f, t, Sxx = signal.spectrogram(data, fs=fs, nperseg=NPERSEG, noverlap=NOVERLAP)
    
    # Scale logarithmically to handle human perception of loudness and prevent peak clipping
    # Avoid log(0) with log1p (log(1 + x))
    log_Sxx = np.log1p(Sxx)
    return log_Sxx

def find_peaks(spectrogram: np.ndarray) -> list[tuple[int, int]]:
    """Finds local maxima peaks in spectrogram using a maximum filter."""
    if spectrogram.size == 0:
        return []
        
    # Define neighborhood size: 15 bins in frequency, 15 bins in time (approx 230 Hz x 480 ms)
    # This ensures peaks are spaced out and we don't over-generate hashes in noisy areas
    size = (15, 15)
    
    # Apply maximum filter
    local_max = (ndimage.maximum_filter(spectrogram, size=size) == spectrogram)
    
    # We filter out quiet background noise by setting threshold at 10% of max amplitude,
    # with a minimum absolute threshold of 1e-7 to filter out silent channels.
    max_val = np.max(spectrogram)
    threshold = max(1e-7, 0.1 * max_val)
    
    # Get coordinates of peaks
    peak_coords = np.argwhere(local_max & (spectrogram > threshold))
    
    # Sort peaks by time index (ascending)
    peaks = sorted([(int(f_idx), int(t_idx)) for f_idx, t_idx in peak_coords], key=lambda x: x[1])
    return peaks

def generate_hashes(peaks: list[tuple[int, int]]) -> list[tuple[int, float]]:
    """Generates combinatorial peak hashes. Returns list of (hash_val, offset_seconds)."""
    fingerprints = []
    num_peaks = len(peaks)
    
    for i in range(num_peaks):
        f1, t1 = peaks[i]
        
        # Look ahead for target zone peaks
        target_count = 0
        for j in range(i + 1, num_peaks):
            f2, t2 = peaks[j]
            dt = t2 - t1
            
            # Check target zone boundaries
            if dt < MIN_DELTA_T:
                continue
            if dt > MAX_DELTA_T:
                # Since peaks are sorted by time, if dt exceeds max, subsequent peaks will also exceed
                break
                
            # Create a 32-bit integer hash:
            # f1: 9 bits (fits 0-511 frequency bins since NPERSEG=1024 -> 513 unique frequency bins)
            # f2: 9 bits (fits 0-511 frequency bins)
            # dt: 8 bits (fits 0-255 time bins)
            # Total bits used: 9 + 9 + 8 = 26 bits
            if f1 < 512 and f2 < 512 and dt < 256:
                hash_val = (f1 << 17) | (f2 << 8) | dt
                offset_seconds = t1 * TIME_STEP
                fingerprints.append((hash_val, offset_seconds))
                
                target_count += 1
                if target_count >= TARGET_PEAK_LIMIT:
                    break
                    
    return fingerprints

def process_audio_data(data: np.ndarray, fs: int) -> list[tuple[int, float]]:
    """Processes raw audio data to extract hashes in memory-efficient chunks."""
    # Convert stereo to mono
    if len(data.shape) > 1:
        data = data.mean(axis=1)
        
    # Resample if sample rate doesn't match target rate
    if fs != DEFAULT_FS:
        # Convert to float for resampling
        if data.dtype == np.int16:
            data = data.astype(np.float32) / 32768.0
        elif data.dtype == np.int32:
            data = data.astype(np.float32) / 2147483648.0
        elif data.dtype != np.float32 and data.dtype != np.float64:
            data = data.astype(np.float32)
        num_samples = int(len(data) * DEFAULT_FS / fs)
        data = signal.resample(data, num_samples)
        fs = DEFAULT_FS
        
    # Define chunk size: 5 minutes = 300 seconds
    chunk_length_seconds = 300
    chunk_size = chunk_length_seconds * DEFAULT_FS  # 4,800,000 samples
    overlap_size = NPERSEG  # overlap to avoid boundary effects
    
    peaks = []
    total_samples = len(data)
    step = chunk_size
    
    for start_idx in range(0, total_samples, step):
        end_idx = min(start_idx + chunk_size + overlap_size, total_samples)
        chunk_data = data[start_idx:end_idx]
        
        if len(chunk_data) < NPERSEG:
            break
            
        # Convert this chunk to float32 normalized to [-1.0, 1.0] only when needed
        if chunk_data.dtype == np.int16:
            chunk_data_float = chunk_data.astype(np.float32) / 32768.0
        elif chunk_data.dtype == np.int32:
            chunk_data_float = chunk_data.astype(np.float32) / 2147483648.0
        elif chunk_data.dtype != np.float32 and chunk_data.dtype != np.float64:
            chunk_data_float = chunk_data.astype(np.float32)
        else:
            chunk_data_float = chunk_data
            
        # Compute spectrogram for this chunk
        chunk_spec = get_spectrogram(chunk_data_float, DEFAULT_FS)
        
        # Find peaks in the chunk
        chunk_peaks = find_peaks(chunk_spec)
        
        # Map peak time offsets back to the global timeline
        # Each time bin in the spectrogram corresponds to TIME_STEP (0.032s), i.e., 512 samples.
        start_t_idx = start_idx // 512
        for f_idx, t_idx in chunk_peaks:
            global_t_idx = start_t_idx + t_idx
            
            # Only keep the peak if it belongs to the current chunk range (not the overlap)
            # unless this is the very last chunk.
            is_last_chunk = (start_idx + step >= total_samples)
            if t_idx < (chunk_size // 512) or is_last_chunk:
                peaks.append((f_idx, global_t_idx))
                
    hashes = generate_hashes(peaks)
    return hashes

def fingerprint_file(file_path: str) -> list[tuple[int, float]]:
    """Reads a WAV file and returns its fingerprints."""
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Audio file not found: {file_path}")
        
    fs, data = wavfile.read(file_path)
    return process_audio_data(data, fs)
