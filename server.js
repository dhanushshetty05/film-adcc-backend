const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const SYNC_SERVER_URL = process.env.SYNC_SERVER_URL || 'http://127.0.0.1:5000';

const PORT = process.env.PORT || 3000;
const BASE_DIR = __dirname;
const SITE_DIR = path.join(BASE_DIR, 'www.adccworld.com');
const RAILWAY_DIR = path.join(BASE_DIR, 'adccworld-production.up.railway.app');
const STORAGE_DIR = path.join(BASE_DIR, 'storage.googleapis.com');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf'
};

function sanitizeJSONString(str) {
    let inString = false;
    let escaped = false;
    let result = '';
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (char === '"' && !escaped) {
            inString = !inString;
            result += char;
        } else if (inString) {
            if (char === '\\') {
                escaped = !escaped;
                result += char;
            } else {
                escaped = false;
                if (char === '\n') {
                    result += '\\n';
                } else if (char === '\r') {
                    result += '\\r';
                } else if (char === '\t') {
                    result += '\\t';
                } else {
                    result += char;
                }
            }
        } else {
            result += char;
        }
    }
    return result;
}

function proxyRequest(req, res, targetPath) {
    const parsedTarget = url.parse(SYNC_SERVER_URL);
    const useHttps = parsedTarget.protocol === 'https:';
    const httpModule = useHttps ? require('https') : require('http');

    const options = {
        hostname: parsedTarget.hostname,
        port: parsedTarget.port || (useHttps ? 443 : 80),
        path: targetPath,
        method: req.method,
        headers: { ...req.headers }
    };
    
    delete options.headers['host'];
    
    const proxyReq = httpModule.request(options, (proxyRes) => {
        res.writeHead(proxyRes.statusCode, proxyRes.headers);
        proxyRes.pipe(res, { end: true });
    });
    
    proxyReq.on('error', (err) => {
        console.error('Proxy error:', err);
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Bad Gateway: Sync server is not running or unreachable.' }));
    });
    
    req.pipe(proxyReq, { end: true });
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    let pathname = parsedUrl.pathname;

    console.log(`[${req.method}] ${pathname}`);

    // CORS Headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // 1. Home / Root routing
    if (pathname === '/' || pathname === '/home') {
        pathname = '/home.html';
    }

    // 2. /films/all API routing
    if (pathname === '/films/all') {
        const filmsPath = path.join(RAILWAY_DIR, 'films', 'all.html');
        fs.readFile(filmsPath, 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading films list:', err);
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error reading films list');
                return;
            }

            try {
                // Parse the films JSON and rewrite poster URLs to use local stream route
                const sanitizedData = sanitizeJSONString(data);
                const films = JSON.parse(sanitizedData);
                const updatedFilms = films.map(film => {
                    const id = film.id;
                    return {
                        ...film,
                        poster_url: `/stream/${id}/poster`
                    };
                });

                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify(updatedFilms));
            } catch (parseErr) {
                console.error('Error parsing films JSON:', parseErr);
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error parsing films JSON');
            }
        });
        return;
    }

    // 2b. Add Movie API Endpoint
    if (pathname === '/api/movies/add' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const movieData = JSON.parse(body);
                if (!movieData.title) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Title is required' }));
                    return;
                }

                const crypto = require('crypto');
                const uuid = crypto.randomUUID();
                const year = movieData.year || (movieData.release_date ? parseInt(movieData.release_date.split('-')[0]) : new Date().getFullYear());

                let posterUrl = '';

                // Handle poster image base64 if provided
                if (movieData.posterImageBase64) {
                    const matches = movieData.posterImageBase64.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
                    if (matches && matches.length === 3) {
                        const mimeType = matches[1];
                        const base64Data = matches[2];
                        let ext = 'png';
                        if (mimeType.includes('jpeg') || mimeType.includes('jpg')) ext = 'jpeg';
                        else if (mimeType.includes('webp')) ext = 'webp';
                        else if (mimeType.includes('gif')) ext = 'gif';

                        const filmStorageDir = path.join(STORAGE_DIR, 'adccworld', 'films', uuid);
                        
                        // Recursive directory creation
                        fs.mkdirSync(filmStorageDir, { recursive: true });

                        const buffer = Buffer.from(base64Data, 'base64');
                        const posterFileName = `poster.${ext}`;
                        const posterFilePath = path.join(filmStorageDir, posterFileName);

                        fs.writeFileSync(posterFilePath, buffer);
                        posterUrl = `/stream/${uuid}/poster`;
                    }
                }

                // Add film to database
                const filmsPath = path.join(RAILWAY_DIR, 'films', 'all.html');
                fs.readFile(filmsPath, 'utf8', (err, data) => {
                    let films = [];
                    if (!err && data) {
                        try {
                            films = JSON.parse(sanitizeJSONString(data));
                        } catch (e) {
                            console.error('Error parsing existing films database:', e);
                        }
                    }

                    const newFilm = {
                        id: uuid,
                        title: movieData.title,
                        genre: movieData.genre || '',
                        language: movieData.language || '',
                        director: movieData.director || '',
                        producer: movieData.producer || '',
                        release_date: movieData.release_date || '',
                        year: parseInt(year) || new Date().getFullYear(),
                        poster_url: posterUrl || `https://adccworld-production.up.railway.app/stream/${uuid}/poster?v=2`,
                        status: movieData.status || 'coming_soon',
                        ad_cc_languages: movieData.ad_cc_languages || [movieData.language]
                    };

                    films.push(newFilm);

                    fs.writeFile(filmsPath, JSON.stringify(films), 'utf8', (writeErr) => {
                        if (writeErr) {
                            console.error('Error saving new film:', writeErr);
                            res.writeHead(500, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ error: 'Failed to write database file' }));
                            return;
                        }

                        res.writeHead(200, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ success: true, movie: newFilm }));
                    });
                });
            } catch (err) {
                console.error('Error processing add movie request:', err);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to parse request data' }));
            }
        });
        return;
    }

    // 2b-2. Update Movie API Endpoint
    if (pathname === '/api/movies/update' && req.method === 'PUT') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const movieData = JSON.parse(body);
                const uuid = movieData.id;
                if (!uuid) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Movie ID is required for updates' }));
                    return;
                }
                if (!movieData.title) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Title is required' }));
                    return;
                }

                // Read existing database
                const filmsPath = path.join(RAILWAY_DIR, 'films', 'all.html');
                fs.readFile(filmsPath, 'utf8', (err, data) => {
                    if (err) {
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ error: 'Database file not found' }));
                        return;
                    }

                    try {
                        let films = JSON.parse(sanitizeJSONString(data));
                        const filmIndex = films.findIndex(film => film.id === uuid);
                        if (filmIndex === -1) {
                            res.writeHead(404, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ error: 'Film not found' }));
                            return;
                        }

                        const existingFilm = films[filmIndex];
                        let posterUrl = existingFilm.poster_url;

                        // Handle poster image base64 if provided
                        if (movieData.posterImageBase64) {
                            const matches = movieData.posterImageBase64.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
                            if (matches && matches.length === 3) {
                                const mimeType = matches[1];
                                const base64Data = matches[2];
                                let ext = 'png';
                                if (mimeType.includes('jpeg') || mimeType.includes('jpg')) ext = 'jpeg';
                                else if (mimeType.includes('webp')) ext = 'webp';
                                else if (mimeType.includes('gif')) ext = 'gif';

                                const filmStorageDir = path.join(STORAGE_DIR, 'adccworld', 'films', uuid);
                                
                                // Delete existing poster files first if they exist
                                if (fs.existsSync(filmStorageDir)) {
                                    try {
                                        const files = fs.readdirSync(filmStorageDir);
                                        for (const file of files) {
                                            if (file.startsWith('poster.')) {
                                                fs.unlinkSync(path.join(filmStorageDir, file));
                                            }
                                        }
                                    } catch (cleanupErr) {
                                        console.error('Error cleaning up old posters:', cleanupErr);
                                    }
                                } else {
                                    fs.mkdirSync(filmStorageDir, { recursive: true });
                                }

                                const buffer = Buffer.from(base64Data, 'base64');
                                const posterFileName = `poster.${ext}`;
                                const posterFilePath = path.join(filmStorageDir, posterFileName);

                                fs.writeFileSync(posterFilePath, buffer);
                                posterUrl = `/stream/${uuid}/poster`;
                            }
                        }

                        const year = movieData.year || (movieData.release_date ? parseInt(movieData.release_date.split('-')[0]) : existingFilm.year);

                        const updatedFilm = {
                            ...existingFilm,
                            title: movieData.title,
                            genre: movieData.genre || '',
                            language: movieData.language || '',
                            director: movieData.director || '',
                            producer: movieData.producer || '',
                            release_date: movieData.release_date || '',
                            year: parseInt(year) || existingFilm.year,
                            poster_url: posterUrl,
                            status: movieData.status || 'coming_soon',
                            ad_cc_languages: movieData.ad_cc_languages || [movieData.language]
                        };

                        films[filmIndex] = updatedFilm;

                        fs.writeFile(filmsPath, JSON.stringify(films), 'utf8', (writeErr) => {
                            if (writeErr) {
                                console.error('Error updating film:', writeErr);
                                res.writeHead(500, { 'Content-Type': 'application/json' });
                                res.end(JSON.stringify({ error: 'Failed to write database file' }));
                                return;
                            }

                            res.writeHead(200, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ success: true, movie: updatedFilm }));
                        });
                    } catch (e) {
                        console.error('Error parsing database file during update:', e);
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ error: 'Failed to parse database file' }));
                    }
                });
            } catch (err) {
                console.error('Error processing update movie request:', err);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to parse request data' }));
            }
        });
        return;
    }

    // 2c. Delete Movie API Endpoint
    if (pathname === '/api/movies/delete' && req.method === 'DELETE') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const deleteData = JSON.parse(body);
                const uuid = deleteData.id;
                if (!uuid) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'ID is required' }));
                    return;
                }

                const filmsPath = path.join(RAILWAY_DIR, 'films', 'all.html');
                fs.readFile(filmsPath, 'utf8', (err, data) => {
                    if (err) {
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ error: 'Database file not found' }));
                        return;
                    }

                    try {
                        let films = JSON.parse(sanitizeJSONString(data));
                        const filteredFilms = films.filter(film => film.id !== uuid);

                        fs.writeFile(filmsPath, JSON.stringify(filteredFilms), 'utf8', (writeErr) => {
                            if (writeErr) {
                                res.writeHead(500, { 'Content-Type': 'application/json' });
                                res.end(JSON.stringify({ error: 'Failed to write database file' }));
                                return;
                            }

                            // Clean up corresponding storage directory if exists
                            const filmStorageDir = path.join(STORAGE_DIR, 'adccworld', 'films', uuid);
                            if (fs.existsSync(filmStorageDir)) {
                                try {
                                    fs.rmSync(filmStorageDir, { recursive: true, force: true });
                                } catch (rmErr) {
                                    console.error('Error cleaning up film storage directory:', rmErr);
                                }
                            }

                            // Delete from Python fingerprint server as well (non-blocking)
                            const parsedTarget = url.parse(SYNC_SERVER_URL);
                            const useHttps = parsedTarget.protocol === 'https:';
                            const httpModule = useHttps ? require('https') : require('http');

                            const deleteReq = httpModule.request({
                                hostname: parsedTarget.hostname,
                                port: parsedTarget.port || (useHttps ? 443 : 80),
                                path: '/api/movies/delete',
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                }
                            }, (deleteRes) => {
                                deleteRes.resume();
                            });
                            deleteReq.on('error', (err) => {
                                console.warn('Failed to notify Python server of film deletion:', err.message);
                            });
                            deleteReq.write(JSON.stringify({ id: uuid }));
                            deleteReq.end();

                            res.writeHead(200, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ success: true }));
                        });
                    } catch (e) {
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ error: 'Failed to parse database file' }));
                    }
                });
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to parse request data' }));
            }
        });
        return;
    }

    // 3. /stream/:uuid/poster routing
    const posterMatch = pathname.match(/^\/stream\/([a-f0-9-]+)\/poster$/);
    if (posterMatch) {
        const uuid = posterMatch[1];
        const filmStorageDir = path.join(STORAGE_DIR, 'adccworld', 'films', uuid);

        fs.readdir(filmStorageDir, (err, files) => {
            if (err || !files) {
                console.error(`Error reading storage directory for film ${uuid}:`, err);
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Poster directory not found');
                return;
            }

            // Find file starting with poster
            const posterFile = files.find(f => f.startsWith('poster.'));
            if (!posterFile) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Poster image not found');
                return;
            }

            const posterPath = path.join(filmStorageDir, posterFile);
            const ext = path.extname(posterFile).toLowerCase();
            const contentType = MIME_TYPES[ext] || 'application/octet-stream';

            fs.readFile(posterPath, (err, content) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('Error reading poster image');
                    return;
                }
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content);
            });
        });
        return;
    }

    // 3b. /stream/:uuid/audio routing
    const audioMatch = pathname.match(/^\/stream\/([a-f0-9-]+)\/audio$/);
    if (audioMatch) {
        const uuid = audioMatch[1];
        const filmStorageDir = path.join(STORAGE_DIR, 'adccworld', 'films', uuid);

        fs.readdir(filmStorageDir, (err, files) => {
            if (err || !files) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Audio directory not found');
                return;
            }

            const audioFile = files.find(f => f.startsWith('track.'));
            if (!audioFile) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Audio track file not found');
                return;
            }

            const audioPath = path.join(filmStorageDir, audioFile);
            fs.stat(audioPath, (statErr, stats) => {
                if (statErr || !stats.isFile()) {
                    res.writeHead(404, { 'Content-Type': 'text/plain' });
                    res.end('Audio track not found');
                    return;
                }

                const ext = path.extname(audioFile).toLowerCase();
                const contentType = MIME_TYPES[ext] || 'audio/mpeg';
                const totalLength = stats.size;
                const range = req.headers.range;

                if (range) {
                    const parts = range.replace(/bytes=/, "").split("-");
                    const start = parseInt(parts[0], 10);
                    const end = parts[1] ? parseInt(parts[1], 10) : totalLength - 1;
                    const chunksize = (end - start) + 1;

                    res.writeHead(206, {
                        'Content-Range': `bytes ${start}-${end}/${totalLength}`,
                        'Accept-Ranges': 'bytes',
                        'Content-Length': chunksize,
                        'Content-Type': contentType,
                        'Access-Control-Allow-Origin': '*'
                    });

                    const fileStream = fs.createReadStream(audioPath, { start, end });
                    fileStream.pipe(res);
                } else {
                    res.writeHead(200, {
                        'Content-Length': totalLength,
                        'Content-Type': contentType,
                        'Accept-Ranges': 'bytes',
                        'Access-Control-Allow-Origin': '*'
                    });
                    const fileStream = fs.createReadStream(audioPath);
                    fileStream.pipe(res);
                }
            });
        });
        return;
    }

    // 4. /sync/match POST routing (Proxied to Python sync backend)
    if (pathname === '/sync/match' && req.method === 'POST') {
        proxyRequest(req, res, '/api/sync/match');
        return;
    }

    // 4b. /api/movies/fingerprint POST routing (Proxied to Python sync backend)
    if (pathname === '/api/movies/fingerprint' && req.method === 'POST') {
        proxyRequest(req, res, '/api/movies/fingerprint');
        return;
    }

    // 5. Static file serving from www.adccworld.com
    const relativePath = pathname.startsWith('/') ? pathname.slice(1) : pathname;
    const filePath = path.join(SITE_DIR, relativePath);

    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            console.warn(`File not found: ${filePath}`);
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        fs.readFile(filePath, (err, content) => {
            if (err) {
                console.error(`Error reading file ${filePath}:`, err);
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                return;
            }
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        });
    });
});

server.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`  Local server is running at: http://localhost:${PORT}  `);
    console.log(`  To preview, open: http://localhost:${PORT}/home.html`);
    console.log(`====================================================`);
});
