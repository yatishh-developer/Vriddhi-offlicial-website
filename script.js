// VABOS Cinematic Optimized JS
// Keeps motion and futuristic feel, but avoids heavy libraries.

const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

if (nav && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal animations
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("visible"));
}

// Typing loop
const typingText = document.getElementById("typingText");
const phrases = [
  "Business brain online",
  "Voice workflow active",
  "Vriddhi engine connected",
  "Growth intelligence ready",
  "Business OS mode activated"
];

let phrase = 0;
let char = 0;
let deleting = false;

function typeLoop() {
  if (!typingText || prefersReducedMotion) return;

  const current = phrases[phrase];

  if (!deleting) {
    typingText.textContent = current.slice(0, char + 1);
    char++;
    if (char === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1200);
      return;
    }
  } else {
    typingText.textContent = current.slice(0, char - 1);
    char--;
    if (char === 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, deleting ? 38 : 62);
}

typeLoop();

// Subtle 3D parallax for desktop only
const heroWorld = document.getElementById("heroWorld");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (heroWorld && canHover && !prefersReducedMotion) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 12;
    targetY = (e.clientY / window.innerHeight - 0.5) * -10;
  }, { passive: true });

  function parallax() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    heroWorld.style.transform = `rotateY(${currentX}deg) rotateX(${currentY}deg)`;
    requestAnimationFrame(parallax);
  }

  parallax();
}

// Lightweight neural particle canvas
(function neuralCanvas() {
  if (prefersReducedMotion) return;

  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let last = 0;
  let mouse = { x: -9999, y: -9999 };

  const isMobile = window.matchMedia("(max-width: 720px)").matches;
  const fps = isMobile ? 24 : 30;
  const frameDelay = 1000 / fps;

  function setup() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const area = width * height;
    const baseCount = Math.floor(area / (isMobile ? 21000 : 15500));
    const count = Math.max(isMobile ? 28 : 48, Math.min(isMobile ? 48 : 90, baseCount));

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.22 : 0.32),
      vy: (Math.random() - 0.5) * (isMobile ? 0.22 : 0.32),
      r: Math.random() * 1.5 + 0.8,
      c: Math.random() > 0.55 ? "purple" : "sky"
    }));
  }

  function draw(time) {
    requestAnimationFrame(draw);
    if (time - last < frameDelay) return;
    last = time;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;

      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const dm = Math.sqrt(dxm * dxm + dym * dym);
      if (dm < 120 && canHover) {
        p.x += dxm / 260;
        p.y += dym / 260;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c === "purple" ? "rgba(124,58,237,0.34)" : "rgba(32,199,255,0.45)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const limit = isMobile ? 96 : 125;

        if (dist < limit) {
          const alpha = (1 - dist / limit) * (isMobile ? 0.12 : 0.16);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(29,78,216,${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  if (canHover) {
    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
  }

  window.addEventListener("resize", setup, { passive: true });

  setup();
  requestAnimationFrame(draw);
})();
