# VABOS Cinematic Optimized Website

This version keeps the futuristic feel, animations, 3D-style objects, AI bot, animated tech background, and motion — but it is optimized for mobile, tablet, and PC.

## What changed

- Restored cinematic futuristic hero.
- Added CSS 3D AI bot, holographic disk, orbiting business cards, animated grid, and neural particle background.
- Removed heavy external libraries like Three.js.
- Uses lightweight canvas particles with adaptive particle count and lower FPS on mobile.
- Uses CSS-only 3D objects and animations.
- Mobile navigation included.
- Docker + Nginx deployment included.

## Run locally

Open `index.html` directly.

## Run with Docker Compose

```bash
docker compose up --build
```

Open:

```text
http://localhost:8080
```

## Run with Docker

```bash
docker build -t vabos-website .
docker run -d --name vabos-website -p 8080:80 vabos-website
```

## Deploy to VPS

Upload the folder or ZIP, then run:

```bash
docker compose up -d --build
```

Then open:

```text
http://YOUR_SERVER_IP:8080
```
