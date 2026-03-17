# React 404 App

React + Vite app with a custom 404 page, served by nginx in Docker.

## Run with Docker

```bash
# Build
docker build -t app404 .

# Run
docker run -d -p 8080:80 --name app404 app404

# Open
open http://localhost:8080

# Trigger 404: visit any unknown path, e.g.
open http://localhost:8080/foo/bar

# Stop & remove
docker stop app404 && docker rm app404
```

## Dev mode (no Docker)

```bash
npm install
npm start
# → http://localhost:5173
```
