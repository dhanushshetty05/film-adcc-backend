import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "film_sync.db")

def get_db_connection():
    """Returns a connection to the SQLite database."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initializes the database schema and indices."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        
        # Enable write-ahead logging for better concurrency
        cursor.execute("PRAGMA journal_mode=WAL;")
        
        # Create tables
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS movies (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL
            );
        """)
        
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS fingerprints (
                hash INTEGER NOT NULL,
                movie_id TEXT NOT NULL,
                offset_seconds REAL NOT NULL,
                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
            );
        """)
        
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS subtitles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                movie_id TEXT NOT NULL,
                start_time REAL NOT NULL,
                end_time REAL NOT NULL,
                text TEXT NOT NULL,
                FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
            );
        """)
        
        # Create indices for fast lookup
        cursor.execute("CREATE INDEX IF NOT EXISTS idx_fingerprints_hash ON fingerprints(hash);")
        cursor.execute("CREATE INDEX IF NOT EXISTS idx_subtitles_lookup ON subtitles(movie_id, start_time, end_time);")
        
        conn.commit()

def add_movie(movie_id: str, title: str):
    """Adds or updates a movie record in the database."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            "INSERT OR REPLACE INTO movies (id, title) VALUES (?, ?);",
            (movie_id, title)
        )
        conn.commit()

def delete_movie(movie_id: str):
    """Deletes a movie and all associated fingerprints and subtitles (cascaded)."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        # SQLite foreign key support needs to be enabled per-connection if delete cascade is used
        cursor.execute("PRAGMA foreign_keys = ON;")
        cursor.execute("DELETE FROM movies WHERE id = ?;", (movie_id,))
        # Also clean up fingerprints/subtitles manually just in case
        cursor.execute("DELETE FROM fingerprints WHERE movie_id = ?;", (movie_id,))
        cursor.execute("DELETE FROM subtitles WHERE movie_id = ?;", (movie_id,))
        conn.commit()

def store_fingerprints(movie_id: str, fingerprints: list[tuple[int, float]]):
    """Stores multiple fingerprints for a movie. fingerprints list contains (hash, offset_seconds)."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        # First delete any existing fingerprints for this movie to avoid double indexing
        cursor.execute("DELETE FROM fingerprints WHERE movie_id = ?;", (movie_id,))
        
        # Batch insert
        cursor.executemany(
            "INSERT INTO fingerprints (hash, movie_id, offset_seconds) VALUES (?, ?, ?);",
            [(f_hash, movie_id, offset) for f_hash, offset in fingerprints]
        )
        conn.commit()

def store_subtitles(movie_id: str, subtitles: list[tuple[float, float, str]]):
    """Stores subtitle lines for a movie. subtitles list contains (start_time, end_time, text)."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM subtitles WHERE movie_id = ?;", (movie_id,))
        
        cursor.executemany(
            "INSERT INTO subtitles (movie_id, start_time, end_time, text) VALUES (?, ?, ?, ?);",
            [(movie_id, start, end, text) for start, end, text in subtitles]
        )
        conn.commit()

def get_matching_fingerprints(hashes: list[int]):
    """Given a list of query hashes, retrieves all matching fingerprints from database."""
    if not hashes:
        return []
    
    # We query SQLite using a parameterized query with 'IN'
    # For large lists of hashes, we batch or use a temporary table if needed,
    # but for query chunks of 3-5s, we only have a few hundred hashes, so IN clause works great.
    with get_db_connection() as conn:
        cursor = conn.cursor()
        placeholders = ",".join(["?"] * len(hashes))
        query = f"""
            SELECT f.hash, f.movie_id, f.offset_seconds, m.title
            FROM fingerprints f
            JOIN movies m ON f.movie_id = m.id
            WHERE f.hash IN ({placeholders});
        """
        cursor.execute(query, hashes)
        return cursor.fetchall()

def get_subtitle(movie_id: str, timestamp: float) -> str:
    """Finds the active subtitle for a movie at a given timestamp."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            """
            SELECT text FROM subtitles
            WHERE movie_id = ? AND start_time <= ? AND end_time >= ?
            LIMIT 1;
            """,
            (movie_id, timestamp, timestamp)
        )
        row = cursor.fetchone()
        return row["text"] if row else ""

# Automatically initialize database when database module is imported/loaded
init_db()
print("SQLite Database initialized successfully.")
