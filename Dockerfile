# Use Python 3.10 slim image as base
FROM python:3.10-slim

# Install system dependencies, build tools (for miniaudio), and Node.js
RUN apt-get update && apt-get install -y \
    curl \
    build-essential \
    && curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

# Set working directory inside the container
WORKDIR /app

# Copy dependency definition
COPY requirements.txt ./

# Install Python packages
RUN pip install --no-cache-dir -r requirements.txt

# Copy all project files
COPY . .

# Expose the Node.js port (Render binds to this port via $PORT)
EXPOSE 3000

# Start python sync server in background, and node gateway in foreground
CMD python3 sync_server.py & exec node server.js
