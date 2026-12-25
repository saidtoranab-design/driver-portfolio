import * as THREE from "three";

/**
 * Real-Time 3D Particle Hologram Semi-Truck + Flowing Particle Highway Waves
 * Inspired by dark midnight-sapphire futuristic logistics telemetry visuals.
 */
(function initParticleTruckHero() {
  const container = document.getElementById("hero-3d-bg");
  if (!container) return;

  let renderer, scene, camera;
  let wavePoints, waveGeo, waveOrigY;
  let truckGroup, trailerParticles;
  let currentMode = "reefer";
  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;

  // Generate soft luminous circular particle texture
  function createGlowTexture() {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(186, 230, 253, 0.85)");
    grad.addColorStop(0.6, "rgba(56, 189, 248, 0.25)");
    grad.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }

  // Utility: append sampled points into arrays
  function pushBoxParticles(posArr, colArr, w, h, d, cx, cy, cz, step, colorHex, edgeOnly = false) {
    const col = new THREE.Color(colorHex);
    const hx = w / 2;
    const hy = h / 2;
    const hz = d / 2;

    const addPt = (x, y, z, bright = 1) => {
      posArr.push(cx + x, cy + y, cz + z);
      colArr.push(
        Math.min(1, col.r * bright),
        Math.min(1, col.g * bright),
        Math.min(1, col.b * bright)
      );
    };

    // Sample faces
    for (let x = -hx; x <= hx; x += step) {
      for (let y = -hy; y <= hy; y += step) {
        const onEdgeY = Math.abs(Math.abs(y) - hy) < step * 0.9;
        const onEdgeX = Math.abs(Math.abs(x) - hx) < step * 0.9;
        if (!edgeOnly || onEdgeY || onEdgeX) {
          addPt(x, y, hz, onEdgeY ? 1.25 : 0.85);
          addPt(x, y, -hz, onEdgeY ? 1.25 : 0.75);
        }
      }
    }
    for (let z = -hz; z <= hz; z += step) {
      for (let y = -hy; y <= hy; y += step) {
        const onEdgeY = Math.abs(Math.abs(y) - hy) < step * 0.9;
        const onEdgeZ = Math.abs(Math.abs(z) - hz) < step * 0.9;
        if (!edgeOnly || onEdgeY || onEdgeZ) {
          addPt(hx, y, z, 1.15);
          addPt(-hx, y, z, 0.8);
        }
      }
    }
    for (let x = -hx; x <= hx; x += step) {
      for (let z = -hz; z <= hz; z += step) {
        const onEdge = Math.abs(Math.abs(x) - hx) < step * 0.9 || Math.abs(Math.abs(z) - hz) < step * 0.9;
        if (!edgeOnly || onEdge) {
          addPt(x, hy, z, onEdge ? 1.3 : 0.75);
        }
      }
    }
  }

  function pushWheelParticles(posArr, colArr, cx, cy, cz, radius, width, colorTire, colorRim) {
    const cTire = new THREE.Color(colorTire);
    const cRim = new THREE.Color(colorRim);
    const steps = 26;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      // Outer tire rings across width
      for (let w = -width / 2; w <= width / 2; w += width / 2) {
        posArr.push(cx + cos * radius, cy + sin * radius, cz + w);
        colArr.push(cTire.r, cTire.g, cTire.b);
      }
      // Bright inner alloy rim circle
      posArr.push(cx + cos * (radius * 0.56), cy + sin * (radius * 0.56), cz + (cz >= 0 ? width / 2 + 0.01 : -width / 2 - 0.01));
      colArr.push(cRim.r, cRim.g, cRim.b);
    }
  }

  function pushCircleEmblem(posArr, colArr, cx, cy, cz, radius) {
    const c = new THREE.Color(0xffffff);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      posArr.push(cx, cy + Math.sin(a) * radius, cz + Math.cos(a) * radius);
      colArr.push(c.r, c.g, c.b);
    }
    // 3-point star spokes inside circle
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI * 2) / 3 + Math.PI / 2;
      for (let r = 0.04; r <= radius; r += 0.06) {
        posArr.push(cx + 0.01, cy + Math.sin(a) * r, cz + Math.cos(a) * r);
        colArr.push(c.r, c.g, c.b);
      }
    }
  }

  try {
    scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0.2, 3.6, 13.5);
    camera.lookAt(0.5, 1.4, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const glowTex = createGlowTexture();

    // =========================================================================
    // 1. FLOWING 3D PARTICLE HIGHWAY WAVES
    // =========================================================================
    const cols = 120;
    const rows = 54;
    const wavePositions = new Float32Array(cols * rows * 3);
    const waveColors = new Float32Array(cols * rows * 3);
    waveOrigY = new Float32Array(cols * rows);

    const cDeep = new THREE.Color(0x1d4ed8);
    const cCyan = new THREE.Color(0x38bdf8);
    const cAmber = new THREE.Color(0xf59e0b);

    let ptr = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / (cols - 1) - 0.5) * 34;
        const z = (r / (rows - 1) - 0.5) * 20 - 1;
        const baseY = -0.35 + Math.sin(x * 0.25) * 0.45 + Math.cos(z * 0.35) * 0.35;

        wavePositions[ptr * 3] = x;
        wavePositions[ptr * 3 + 1] = baseY;
        wavePositions[ptr * 3 + 2] = z;
        waveOrigY[ptr] = baseY;

        // Highway ribbon highlight near z ~ 1.5..4.5 curving toward right
        const roadCenter = Math.sin(x * 0.14) * 1.6 + 1.8;
        const distRoad = Math.abs(z - roadCenter);
        let col = cDeep.clone().lerp(cCyan, Math.max(0, 1 - distRoad / 5));
        if (Math.abs(distRoad - 1.3) < 0.22) {
          col = cAmber.clone().lerp(cCyan, 0.35);
        }

        waveColors[ptr * 3] = col.r;
        waveColors[ptr * 3 + 1] = col.g;
        waveColors[ptr * 3 + 2] = col.b;
        ptr++;
      }
    }

    waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute("color", new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.11,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    // =========================================================================
    // 2. 3D PARTICLE HOLOGRAM SEMI-TRUCK (Mercedes Actros / European Cab)
    // =========================================================================
    truckGroup = new THREE.Group();
    scene.add(truckGroup);

    // Tractor particles (constant)
    const tPos = [];
    const tCol = [];

    // Cab body + aerodynamic spoiler
    pushBoxParticles(tPos, tCol, 2.0, 2.15, 2.0, 2.9, 1.75, 0, 0.15, 0x60a5fa, false);
    pushBoxParticles(tPos, tCol, 1.5, 0.45, 1.94, 2.75, 3.05, 0, 0.14, 0x93c5fd, true);
    // Windshield & side glass edges
    pushBoxParticles(tPos, tCol, 0.08, 0.78, 1.78, 3.92, 2.18, 0, 0.12, 0xe0f2fe, true);
    // Grille & emblem
    pushBoxParticles(tPos, tCol, 0.08, 0.85, 1.4, 3.93, 1.15, 0, 0.11, 0x38bdf8, false);
    pushCircleEmblem(tPos, tCol, 3.97, 1.25, 0, 0.28);

    // Warm Glowing Amber Headlights!
    pushBoxParticles(tPos, tCol, 0.14, 0.24, 0.36, 3.94, 0.58, 0.72, 0.06, 0xfbbf24, false);
    pushBoxParticles(tPos, tCol, 0.14, 0.24, 0.36, 3.94, 0.58, -0.72, 0.06, 0xfbbf24, false);
    // Roof amber marker lights
    pushBoxParticles(tPos, tCol, 0.08, 0.08, 0.16, 3.92, 2.86, 0.65, 0.05, 0xf59e0b, false);
    pushBoxParticles(tPos, tCol, 0.08, 0.08, 0.16, 3.92, 2.86, -0.65, 0.05, 0xf59e0b, false);

    // Chassis rails + fuel tanks
    pushBoxParticles(tPos, tCol, 4.0, 0.25, 1.05, 2.0, 0.62, 0, 0.18, 0x38bdf8, true);
    pushBoxParticles(tPos, tCol, 1.2, 0.42, 0.32, 1.85, 0.6, 0.72, 0.14, 0x93c5fd, true);

    // Tractor wheels
    pushWheelParticles(tPos, tCol, 3.25, 0.48, 0.88, 0.48, 0.32, 0x38bdf8, 0xffffff);
    pushWheelParticles(tPos, tCol, 3.25, 0.48, -0.88, 0.48, 0.32, 0x38bdf8, 0xffffff);
    pushWheelParticles(tPos, tCol, 1.1, 0.48, 0.86, 0.48, 0.42, 0x38bdf8, 0xffffff);
    pushWheelParticles(tPos, tCol, 1.1, 0.48, -0.86, 0.48, 0.42, 0x38bdf8, 0xffffff);

    const tractorGeo = new THREE.BufferGeometry();
    tractorGeo.setAttribute("position", new THREE.Float32BufferAttribute(tPos, 3));
    tractorGeo.setAttribute("color", new THREE.Float32BufferAttribute(tCol, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.125,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const tractorPoints = new THREE.Points(tractorGeo, particleMat);
    truckGroup.add(tractorPoints);

    // Switchable Particle Trailer
    function buildTrailerParticles(mode) {
      if (trailerParticles) {
        truckGroup.remove(trailerParticles);
        trailerParticles.geometry.dispose();
      }
      const sPos = [];
      const sCol = [];

      // Trailer chassis + 3 axles
      pushBoxParticles(sPos, sCol, 6.4, 0.2, 1.8, -1.6, 0.88, 0, 0.22, 0x38bdf8, true);
      [-2.85, -3.65, -4.45].forEach((ax) => {
        pushWheelParticles(sPos, sCol, ax, 0.48, 0.86, 0.48, 0.42, 0x38bdf8, 0xe0f2fe);
        pushWheelParticles(sPos, sCol, ax, 0.48, -0.86, 0.48, 0.42, 0x38bdf8, 0xe0f2fe);
      });
      // Red/amber rear tail lights
      pushBoxParticles(sPos, sCol, 0.08, 0.14, 0.28, -4.82, 0.78, 0.72, 0.06, 0xf59e0b, false);
      pushBoxParticles(sPos, sCol, 0.08, 0.14, 0.28, -4.82, 0.78, -0.72, 0.06, 0xf59e0b, false);

      if (mode === "reefer") {
        // Dense luminous reefer body + Thermo King cooling unit
        pushBoxParticles(sPos, sCol, 6.35, 2.25, 2.02, -1.6, 2.1, 0, 0.2, 0x93c5fd, false);
        pushBoxParticles(sPos, sCol, 0.36, 1.3, 1.35, 1.72, 2.35, 0, 0.14, 0x38bdf8, false);
        pushBoxParticles(sPos, sCol, 0.38, 0.12, 0.22, 1.74, 1.85, 0.42, 0.05, 0x34d399, false);
      } else if (mode === "tautliner") {
        // Wireframe curtain ribs + tautliner body
        pushBoxParticles(sPos, sCol, 6.35, 2.25, 2.02, -1.6, 2.1, 0, 0.22, 0x60a5fa, true);
        for (let sx = -4.4; sx <= 1.2; sx += 0.8) {
          pushBoxParticles(sPos, sCol, 0.05, 2.15, 2.04, sx, 2.1, 0, 0.16, 0xe0f2fe, true);
        }
      } else {
        // Corrugated 40' Container
        pushBoxParticles(sPos, sCol, 6.2, 2.15, 1.94, -1.6, 2.05, 0, 0.2, 0xfbbf24, true);
        for (let rx = -4.4; rx <= 1.2; rx += 0.45) {
          pushBoxParticles(sPos, sCol, 0.08, 2.05, 1.98, rx, 2.05, 0, 0.18, 0xf59e0b, true);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(sPos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(sCol, 3));

      trailerParticles = new THREE.Points(geo, particleMat);
      truckGroup.add(trailerParticles);
    }

    buildTrailerParticles(currentMode);

    // Position the 3D truck on the right-hand side facing viewer-left cleanly
    function layoutTruck() {
      const mobile = window.innerWidth < 900;
      if (mobile) {
        truckGroup.position.set(0.2, -0.3, -1.8);
        truckGroup.scale.setScalar(0.68);
        truckGroup.rotation.y = -2.35;
      } else {
        truckGroup.position.set(4.1, 0.15, 0.2);
        truckGroup.scale.setScalar(0.95);
        truckGroup.rotation.y = -2.38; // Angled toward left-front like the screenshot!
      }
    }
    layoutTruck();

    // Pointer parallax
    window.addEventListener("pointermove", (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.7;
    });

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smoothly ease camera parallax
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;
      camera.position.x = 0.2 + mouseX;
      camera.position.y = 3.55 - mouseY;
      camera.lookAt(0.4, 1.4, 0);

      // Undulate highway waves
      const posAttr = waveGeo.attributes.position;
      const arr = posAttr.array;
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = arr[idx * 3];
          const z = arr[idx * 3 + 2];
          arr[idx * 3 + 1] =
            waveOrigY[idx] +
            Math.sin(x * 0.32 - t * 1.6) * 0.18 +
            Math.cos(z * 0.4 + t * 0.9) * 0.12;
          idx++;
        }
      }
      posAttr.needsUpdate = true;

      // Subtle truck suspension float
      truckGroup.position.y = (window.innerWidth < 900 ? -0.3 : 0.15) + Math.sin(t * 2.1) * 0.04;

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("resize", () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      layoutTruck();
    });

    window.setTruckTrailerMode = function (mode) {
      if (mode === currentMode) return;
      currentMode = mode;
      buildTrailerParticles(mode);
    };
  } catch (err) {
    console.warn("WebGL 3D background unavailable:", err);
  }
})();
