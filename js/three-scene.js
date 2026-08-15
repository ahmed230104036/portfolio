/* ========================================
   Three.js Particle Network Background
   Mouse-reactive · multi-color · twinkling
   ======================================== */

function initParticleNetwork() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 50;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Adaptive particle count (lighter on small screens)
  const particleCount = window.innerWidth < 768 ? 90 : 170;
  const spread = 90;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const basePos = new Float32Array(particleCount * 3);
  const velocities = [];

  const cCyan = new THREE.Color(0x00f5ff);
  const cPurple = new THREE.Color(0xb026ff);

  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * spread;
    const y = (Math.random() - 0.5) * spread;
    const z = (Math.random() - 0.5) * spread;
    positions[i * 3] = basePos[i * 3] = x;
    positions[i * 3 + 1] = basePos[i * 3 + 1] = y;
    positions[i * 3 + 2] = basePos[i * 3 + 2] = z;

    const col = cCyan.clone().lerp(cPurple, Math.random());
    colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;

    velocities.push({ x: (Math.random() - 0.5) * 0.02, y: (Math.random() - 0.5) * 0.02, z: (Math.random() - 0.5) * 0.02 });
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.55, transparent: true, opacity: 0.85,
    vertexColors: true, blending: THREE.AdditiveBlending, depthWrite: false
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  const linesMaterial = new THREE.LineBasicMaterial({
    color: 0x00f5ff, transparent: true, opacity: 0.1,
    blending: THREE.AdditiveBlending
  });
  let linesMesh = null;

  function updateLines() {
    if (linesMesh) { scene.remove(linesMesh); linesMesh.geometry.dispose(); }
    const linePositions = [];
    const maxDist = 16;
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxDist * maxDist) {
          linePositions.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
          linePositions.push(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
        }
      }
    }
    if (linePositions.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      linesMesh = new THREE.LineSegments(g, linesMaterial);
      scene.add(linesMesh);
    }
  }

  // Mouse tracking (normalized + world target for repulsion)
  let mouseX = 0, mouseY = 0;
  const mouseWorld = new THREE.Vector3();
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseWorld.set(mouseX * spread * 0.5, -mouseY * spread * 0.5, 0);
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  let frameCount = 0;
  let rafId = null;
  let running = false;
  const repelRadius = 18;
  function animate() {
    rafId = requestAnimationFrame(animate);
    frameCount++;

    for (let i = 0; i < particleCount; i++) {
      basePos[i * 3] += velocities[i].x;
      basePos[i * 3 + 1] += velocities[i].y;
      basePos[i * 3 + 2] += velocities[i].z;
      const half = spread / 2;
      if (Math.abs(basePos[i * 3]) > half) velocities[i].x *= -1;
      if (Math.abs(basePos[i * 3 + 1]) > half) velocities[i].y *= -1;
      if (Math.abs(basePos[i * 3 + 2]) > half) velocities[i].z *= -1;

      // Gentle mouse repulsion in the front plane
      let px = basePos[i * 3], py = basePos[i * 3 + 1];
      const dx = px - mouseWorld.x, dy = py - mouseWorld.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < repelRadius && d > 0.001) {
        const force = (repelRadius - d) / repelRadius;
        px += (dx / d) * force * 6;
        py += (dy / d) * force * 6;
      }
      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = basePos[i * 3 + 2];
    }

    // Twinkle
    particleMaterial.size = 0.5 + Math.sin(frameCount * 0.05) * 0.12;
    particleGeometry.attributes.position.needsUpdate = true;
    if (frameCount % 3 === 0) updateLines();

    camera.position.x += (mouseX * 6 - camera.position.x) * 0.025;
    camera.position.y += (-mouseY * 6 - camera.position.y) * 0.025;
    camera.lookAt(scene.position);
    particles.rotation.y += 0.0004;

    renderer.render(scene, camera);
  }

  function start() {
    if (running) return;
    running = true;
    canvas.style.display = '';
    animate();
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    renderer.clear();
    canvas.style.display = 'none';
  }

  // Expose controls for the performance toggle
  window.PortfolioFX = window.PortfolioFX || {};
  window.PortfolioFX.particles = { start, stop };

  // Honor saved low-power preference
  if (localStorage.getItem('lowPower') === '1') {
    stop();
  } else {
    start();
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initParticleNetwork);
} else {
  initParticleNetwork();
}
