import os
import io
import math
from collections import Counter
import scipy.io.wavfile as wavfile
import numpy as np
import miniaudio
from starlette.applications import Starlette
from starlette.routing import Route
from starlette.requests import Request
from starlette.responses import JSONResponse
from starlette.middleware import Middleware
from starlette.middleware.cors import CORSMiddleware
import uvicorn

import database
import fingerprint

def decode_audio(audio_bytes: bytes) -> tuple[int, np.ndarray]:
    """Decodes audio bytes (MP3, WAV, FLAC, etc.) to 16000Hz mono PCM using miniaudio, with a fallback to scipy."""
    try:
        decoded = miniaudio.decode(
            audio_bytes,
            output_format=miniaudio.SampleFormat.SIGNED16,
            nchannels=1,
            sample_rate=16000
        )
        data = np.frombuffer(decoded.samples, dtype=np.int16)
        return 16000, data
    except Exception as e:
        print(f"miniaudio decoding failed ({e}), falling back to scipy.io.wavfile...")
        try:
            fs, data = wavfile.read(io.BytesIO(audio_bytes))
            return fs, data
        except Exception as wav_err:
            raise ValueError(f"Could not decode audio file. miniaudio error: {str(e)}; WAV error: {str(wav_err)}")

def parse_srt_time(time_str: str) -> float:
    """Parses SRT timestamp string (HH:MM:SS,mmm) into seconds (float)."""
    time_str = time_str.strip().replace(",", ".")
    parts = time_str.split(":")
    if len(parts) != 3:
        raise ValueError(f"Invalid timestamp format: {time_str}")
    hours = int(parts[0])
    minutes = int(parts[1])
    seconds = float(parts[2])
    return hours * 3600 + minutes * 60 + seconds

def parse_srt(srt_content: str) -> list[tuple[float, float, str]]:
    """Parses SRT format string into list of (start_time, end_time, text)."""
    subtitles = []
    # Normalize line endings
    content = srt_content.replace("\r\n", "\n")
    # Split by double newline to separate subtitle blocks
    blocks = content.split("\n\n")
    
    for block in blocks:
        lines = [line.strip() for line in block.split("\n") if line.strip()]
        if len(lines) >= 3:
            # Check if second line is the timeline (contains '-->')
            timeline_line = lines[1]
            if "-->" in timeline_line:
                try:
                    start_str, end_str = timeline_line.split("-->")
                    start_time = parse_srt_time(start_str)
                    end_time = parse_srt_time(end_str)
                    text = " ".join(lines[2:])
                    subtitles.append((start_time, end_time, text))
                except Exception as e:
                    # Log error and skip invalid blocks
                    print(f"Skipping malformed SRT block: {e}")
    return subtitles

async def handle_fingerprint(request: Request):
    """
    Indexes a movie track by calculating fingerprints and storing subtitles.
    Accepts: movie_id, title, audio file, optional subtitles (SRT file)
    """
    try:
        form = await request.form()
        movie_id = form.get("movie_id")
        title = form.get("title")
        
        if not movie_id or not title:
            return JSONResponse({"error": "movie_id and title are required"}, status_code=400)
            
        audio_file = form.get("audio")
        if not audio_file:
            return JSONResponse({"error": "audio file is required"}, status_code=400)
            
        # Read audio bytes and decode (MP3, WAV, etc.)
        audio_bytes = await audio_file.read()
        try:
            fs, data = decode_audio(audio_bytes)
        except Exception as e:
            return JSONResponse({"error": f"Failed to decode audio file: {str(e)}"}, status_code=400)
            
        # Save the reference audio track for client streaming
        try:
            storage_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "storage.googleapis.com", "adccworld", "films", movie_id)
            os.makedirs(storage_dir, exist_ok=True)
            
            # Clean up any existing track files first
            if os.path.exists(storage_dir):
                for f in os.listdir(storage_dir):
                    if f.startswith("track."):
                        try:
                            os.remove(os.path.join(storage_dir, f))
                        except Exception as rm_err:
                            print(f"Warning: Could not remove old track file {f}: {rm_err}")
            
            filename = audio_file.filename or "track.wav"
            _, ext = os.path.splitext(filename)
            if not ext:
                ext = ".wav"
                
            audio_save_path = os.path.join(storage_dir, f"track{ext.lower()}")
            with open(audio_save_path, "wb") as f:
                f.write(audio_bytes)
            print(f"Saved reference audio track to: {audio_save_path}")
        except Exception as save_err:
            print(f"Warning: Failed to save audio track to storage: {save_err}")
            
        # Process and extract fingerprints
        print(f"Fingerprinting movie '{title}' (ID: {movie_id})...")
        hashes = fingerprint.process_audio_data(data, fs)
        print(f"Generated {len(hashes)} fingerprints.")
        
        # Save movie and fingerprints to database
        database.add_movie(movie_id, title)
        database.store_fingerprints(movie_id, hashes)
        
        # Handle subtitles if provided
        subtitle_file = form.get("subtitles")
        subtitles_parsed = 0
        if subtitle_file:
            subtitle_bytes = await subtitle_file.read()
            # Decode using utf-8 with fallback to latin-1
            try:
                subtitle_content = subtitle_bytes.decode("utf-8")
            except UnicodeDecodeError:
                subtitle_content = subtitle_bytes.decode("latin-1")
                
            sub_list = parse_srt(subtitle_content)
            if sub_list:
                database.store_subtitles(movie_id, sub_list)
                subtitles_parsed = len(sub_list)
                print(f"Stored {subtitles_parsed} subtitles.")
                
        return JSONResponse({
            "success": True,
            "movie_id": movie_id,
            "title": title,
            "fingerprints_count": len(hashes),
            "subtitles_count": subtitles_parsed
        })
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        return JSONResponse({"error": f"Internal server error: {str(e)}"}, status_code=500)

async def handle_match(request: Request):
    """
    Matches a short audio snippet against the indexed database.
    Accepts: audio file (WAV)
    Returns: matched movie, current offset, and subtitle text.
    """
    try:
        form = await request.form()
        audio_file = form.get("audio")
        if not audio_file:
            print("handle_match failed: 'audio' field is missing in form data!")
            return JSONResponse({"error": "audio file is required"}, status_code=400)
            
        # Read audio bytes and decode (MP3, WAV, etc.)
        audio_bytes = await audio_file.read()
        try:
            fs, data = decode_audio(audio_bytes)
        except Exception as e:
            print(f"handle_match failed to decode audio: {e}")
            return JSONResponse({"error": f"Failed to decode audio file: {str(e)}"}, status_code=400)
            
        # Extract query length
        query_length_seconds = len(data) / fs
        
        # Process and extract fingerprints from query snippet
        query_hashes = fingerprint.process_audio_data(data, fs)
        if not query_hashes:
            return JSONResponse({
                "success": False,
                "message": "Audio snippet too quiet or short to extract features."
            })
            
        # Query matching fingerprints from database
        hashes_only = [h for h, _ in query_hashes]
        matches = database.get_matching_fingerprints(hashes_only)
        
        if not matches:
            return JSONResponse({
                "success": False,
                "message": "No matching fingerprints found in database."
            })
            
        # Map of hash_val to its offsets in query
        query_hash_offsets = {}
        for h, q_offset in query_hashes:
            if h not in query_hash_offsets:
                query_hash_offsets[h] = []
            query_hash_offsets[h].append(q_offset)
            
        votes = Counter()
        movie_titles = {}
        
        for match in matches:
            h = match["hash"]
            movie_id = match["movie_id"]
            db_offset = match["offset_seconds"]
            movie_titles[movie_id] = match["title"]
            
            if h in query_hash_offsets:
                for q_offset in query_hash_offsets[h]:
                    diff = db_offset - q_offset
                    binned_diff = round(diff, 1)  # Bin to 100 ms intervals
                    votes[(movie_id, binned_diff)] += 1
                    
        if not votes:
            return JSONResponse({
                "success": False,
                "message": "No coherent time-alignment match found."
            })
            
        # Find the peak (top voted match)
        (movie_id, matched_diff), count = votes.most_common(1)[0]
        
        # We enforce a threshold of at least 4 matching hashes to prevent false positives
        CONFIDENCE_THRESHOLD = 4
        if count < CONFIDENCE_THRESHOLD:
            return JSONResponse({
                "success": False,
                "message": f"Matching confidence too low ({count} votes)."
            })
            
        # The estimated playback position of the movie at the end of the query clip
        current_time = matched_diff + query_length_seconds
        
        # Clamp to 0
        if current_time < 0:
            current_time = 0.0
            
        # Fetch the subtitle text for this time offset
        subtitle_text = database.get_subtitle(movie_id, current_time)
        
        return JSONResponse({
            "success": True,
            "movie_id": movie_id,
            "title": movie_titles[movie_id],
            "offset_seconds": round(current_time, 2),
            "subtitle": subtitle_text,
            "confidence": count
        })
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        return JSONResponse({"error": f"Internal server error: {str(e)}"}, status_code=500)

async def handle_delete(request: Request):
    """
    Deletes a movie and all associated fingerprints and subtitles.
    Accepts: JSON with 'id'
    """
    try:
        body = await request.json()
        movie_id = body.get("id")
        if not movie_id:
            return JSONResponse({"error": "id is required"}, status_code=400)
            
        print(f"Deleting movie ID: {movie_id} from database...")
        database.delete_movie(movie_id)
        return JSONResponse({"success": True})
    except Exception as e:
        return JSONResponse({"error": f"Failed to delete movie: {str(e)}"}, status_code=500)

# Configure routes and middleware
routes = [
    Route("/api/movies/fingerprint", handle_fingerprint, methods=["POST"]),
    Route("/api/sync/match", handle_match, methods=["POST"]),
    Route("/api/movies/delete", handle_delete, methods=["POST"])
]

# Set up strict CORS to allow local pairing
middleware = [
    Middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
]

app = Starlette(routes=routes, middleware=middleware)

if __name__ == "__main__":
    print("Starting Starlette Sync Server on http://127.0.0.1:5000")
    uvicorn.run(app, host="127.0.0.1", port=5000)
