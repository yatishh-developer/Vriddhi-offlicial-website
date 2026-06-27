# VABOS Optimized Website

This is a smoother, mobile-first, Docker-ready version of the VABOS website.

## What was optimized

- Removed heavy Three.js CDN background.
- Removed expensive animated particle canvas.
- Removed mouse-following glow for smoother mobile experience.
- Reduced heavy blur and infinite animations.
- Added mobile navigation.
- Added responsive layouts for phones, tablets, and PCs.
- Uses system fonts, so there are no font downloads.
- Keeps futuristic blue, sky blue, white, and VRIDDHI purple theme.

## Run locally without Docker

Open `index.html` directly in a browser.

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

Open:

```text
http://localhost:8080
```

## Deploy to VPS

Upload this folder to your VPS and run:

```bash
docker compose up -d --build
```

Then open:

```text
http://YOUR_SERVER_IP:8080
```
