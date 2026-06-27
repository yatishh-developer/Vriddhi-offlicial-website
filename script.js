// VABOS Futuristic Website Interactions

const cursorGlow = document.getElementById("cursorGlow");

window.addEventListener("pointermove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const typingText = document.getElementById("typingText");
const phrases = [
  "AI business brain online",
  "voice workflow active",
  "growth engine connected",
  "business intelligence ready",
  "Vriddhi mode activated"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = phrases[phraseIndex];

  if (!deleting) {
    typingText.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1100);
      return;
    }
  } else {
    typingText.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, deleting ? 42 : 72);
}

typeLoop();

// Three.js starfield + tech-network background
(function initSpace() {
  const canvas = document.getElementById("spaceCanvas");

  if (!window.THREE || !canvas) {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1200);
  camera.position.z = 320;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const particleCount = window.innerWidth < 700 ? 420 : 780;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 900;
    positions[i3 + 1] = (Math.random() - 0.5) * 650;
    positions[i3 + 2] = (Math.random() - 0.5) * 500;

    const palette = Math.random();
    if (palette < 0.52) {
      colors[i3] = 0.14;
      colors[i3 + 1] = 0.78;
      colors[i3 + 2] = 1.0;
    } else if (palette < 0.82) {
      colors[i3] = 0.48;
      colors[i3 + 1] = 0.23;
      colors[i3 + 2] = 0.93;
    } else {
      colors[i3] = 0.11;
      colors[i3 + 1] = 0.31;
      colors[i3 + 2] = 0.85;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 2.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  const lineGeometry = new THREE.BufferGeometry();
  const linePositions = [];
  const maxConnections = window.innerWidth < 700 ? 65 : 115;

  for (let i = 0; i < maxConnections; i++) {
    const a = Math.floor(Math.random() * particleCount) * 3;
    const b = Math.floor(Math.random() * particleCount) * 3;

    linePositions.push(
      positions[a], positions[a + 1], positions[a + 2],
      positions[b], positions[b + 1], positions[b + 2]
    );
  }

  lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x24c8ff,
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending
  });

  const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(lines);

  const coreGeometry = new THREE.IcosahedronGeometry(58, 1);
  const coreMaterial = new THREE.MeshBasicMaterial({
    color: 0x24c8ff,
    wireframe: true,
    transparent: true,
    opacity: 0.13
  });

  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  core.position.set(235, -35, -70);
  scene.add(core);

  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);

    points.rotation.y += 0.0009;
    points.rotation.x += 0.00035;

    lines.rotation.y = points.rotation.y;
    lines.rotation.x = points.rotation.x;

    core.rotation.x += 0.004;
    core.rotation.y += 0.006;

    camera.position.x += (mouseX * 16 - camera.position.x) * 0.035;
    camera.position.y += (-mouseY * 16 - camera.position.y) * 0.035;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
