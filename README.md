# VABOS Website – Docker Setup

This package contains the Dockerized version of the **VABOS – Vriddhi AI Business Operating System** website.

## Files

- `index.html` – Website content
- `styles.css` – Futuristic VABOS theme
- `script.js` – Animations and 3D background
- `Dockerfile` – Production Nginx container
- `nginx.conf` – Nginx config with caching, gzip, and static fallback
- `docker-compose.yml` – Easy local deployment
- `.dockerignore` – Clean Docker builds

---

## Run with Docker Compose

```bash
docker compose up --build
```

Open:

```text
http://localhost:8080
```

Stop:

```bash
docker compose down
```

---

## Run with Docker directly

Build image:

```bash
docker build -t vabos-website .
```

Run container:

```bash
docker run -d --name vabos-website -p 8080:80 vabos-website
```

Open:

```text
http://localhost:8080
```

Stop and remove:

```bash
docker stop vabos-website
docker rm vabos-website
```

---

## Upload to VPS

1. Upload this folder or ZIP to your VPS.
2. Install Docker and Docker Compose.
3. Go inside the project folder.
4. Run:

```bash
docker compose up -d --build
```

Your site will run on:

```text
http://YOUR_SERVER_IP:8080
```

For production domain setup, put Nginx Proxy Manager, Cloudflare Tunnel, or a reverse proxy in front of this container.
