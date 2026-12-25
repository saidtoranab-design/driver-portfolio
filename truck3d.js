import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/**
 * Interactive 3D European Semi-Truck Viewer (Three.js)
 * Renders a bright studio 3D tractor + switchable semi-trailer
 * (Reefer / Curtainsider / 40' Container) with 360° orbit & zoom.
 */
(function initTruckViewer() {
  const container = document.getElementById("truck-3d-canvas");
  const fallback = document.getElementById("truck-3d-fallback");
  if (!container) return;

  let renderer, scene, camera, controls, truckGroup, trailerGroup;
  let currentMode = "reefer";
  let animId = null;

  try {
    scene = new THREE.Scene();

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 380;

    camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(8.2, 4.1, 9.2);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Bright daylight studio lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.15);
    hemi.position.set(0, 12, 0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
    keyLight.position.set(8, 13, 9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 35;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.8);
    rimLight.position.set(-9, 6, -7);
    scene.add(rimLight);

    // Studio turntable floor
    const floorGeo = new THREE.CircleGeometry(6.8, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.85,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const ringGeo = new THREE.RingGeometry(5.6, 5.72, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

    // Root truck group
    truckGroup = new THREE.Group();
    scene.add(truckGroup);

    // Shared materials
    const matCabBlue = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      roughness: 0.28,
      metalness: 0.45,
    });
    const matChassis = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.6,
      metalness: 0.4,
    });
    const matChrome = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.2,
      metalness: 0.85,
    });
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.08,
      metalness: 0.8,
    });
    const matTire = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.85,
      metalness: 0.08,
    });
    const matHeadlight = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.9,
    });
    const matAmber = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.7,
    });
    const matTailLight = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 0.6,
    });

    function createWheel(x, y, z, dual = false) {
      const wg = new THREE.Group();
      const width = dual ? 0.36 : 0.26;
      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, width, 24),
        matTire
      );
      tire.rotation.x = Math.PI / 2;
      tire.castShadow = true;
      wg.add(tire);

      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, width + 0.02, 16),
        matChrome
      );
      rim.rotation.x = Math.PI / 2;
      wg.add(rim);

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, width + 0.04, 12),
        matCabBlue
      );
      hub.rotation.x = Math.PI / 2;
      wg.add(hub);

      wg.position.set(x, y, z);
      return wg;
    }

    function addBox(parent, w, h, d, mat, x, y, z, cast = true) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    // =========================================================================
    // TRACTOR UNIT (European Cab-Over, facing +X)
    // =========================================================================
    const tractor = new THREE.Group();
    truckGroup.add(tractor);

    // Tractor chassis rails
    addBox(tractor, 3.6, 0.22, 0.92, matChassis, 2.2, 0.56, 0);
    // Fifth wheel (sellette)
    const fifthWheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.1, 20),
      matChassis
    );
    fifthWheel.position.set(1.1, 0.72, 0);
    tractor.add(fifthWheel);

    // Fuel tanks
    addBox(tractor, 1.0, 0.36, 0.26, matChrome, 2.0, 0.52, 0.62);
    addBox(tractor, 1.0, 0.36, 0.26, matChrome, 2.0, 0.52, -0.62);

    // Lower bumper & steps
    addBox(tractor, 0.35, 0.42, 1.72, matChassis, 3.92, 0.45, 0);
    addBox(tractor, 0.1, 0.16, 0.28, matHeadlight, 4.08, 0.46, 0.66, false);
    addBox(tractor, 0.1, 0.16, 0.28, matHeadlight, 4.08, 0.46, -0.66, false);

    // Main cab body
    addBox(tractor, 1.75, 1.85, 1.68, matCabBlue, 3.12, 1.6, 0);
    // Aerodynamic roof spoiler
    const spoilerGeo = new THREE.BoxGeometry(1.4, 0.42, 1.64);
    const spoiler = new THREE.Mesh(spoilerGeo, matCabBlue);
    spoiler.position.set(2.96, 2.7, 0);
    spoiler.rotation.z = 0.16;
    spoiler.castShadow = true;
    tractor.add(spoiler);

    // Chrome front grille slats
    addBox(tractor, 0.06, 0.78, 1.24, matChassis, 4.0, 1.12, 0, false);
    for (let i = 0; i < 4; i++) {
      addBox(tractor, 0.08, 0.05, 1.1, matChrome, 4.01, 0.86 + i * 0.17, 0, false);
    }

    // Wraparound windshield + side windows
    addBox(tractor, 0.06, 0.68, 1.5, matGlass, 4.0, 1.98, 0, false);
    addBox(tractor, 0.75, 0.56, 1.71, matGlass, 3.45, 1.98, 0, false);

    // Sun visor & amber roof markers
    addBox(tractor, 0.22, 0.12, 1.68, matChassis, 4.04, 2.42, 0);
    addBox(tractor, 0.06, 0.06, 0.14, matAmber, 4.04, 2.52, 0.52, false);
    addBox(tractor, 0.06, 0.06, 0.14, matAmber, 4.04, 2.52, -0.52, false);

    // Side mirrors
    addBox(tractor, 0.12, 0.42, 0.12, matChassis, 3.92, 1.96, 0.94);
    addBox(tractor, 0.12, 0.42, 0.12, matChassis, 3.92, 1.96, -0.94);

    // Tractor wheels (front steer + rear drive)
    tractor.add(createWheel(3.38, 0.42, 0.78, false));
    tractor.add(createWheel(3.38, 0.42, -0.78, false));
    tractor.add(createWheel(1.2, 0.42, 0.75, true));
    tractor.add(createWheel(1.2, 0.42, -0.75, true));

    // =========================================================================
    // SEMI-TRAILER (Switchable: reefer | tautliner | container)
    // =========================================================================
    trailerGroup = new THREE.Group();
    truckGroup.add(trailerGroup);

    function buildTrailer(mode) {
      while (trailerGroup.children.length > 0) {
        trailerGroup.remove(trailerGroup.children[0]);
      }

      // Trailer chassis frame (from x = -4.2 to x = +1.7)
      addBox(trailerGroup, 5.9, 0.16, 1.56, matChassis, -1.25, 0.82, 0);
      // Landing legs
      addBox(trailerGroup, 0.12, 0.55, 0.12, matChassis, 0.4, 0.48, 0.62);
      addBox(trailerGroup, 0.12, 0.55, 0.12, matChassis, 0.4, 0.48, -0.62);
      // Rear bumper + tail lights
      addBox(trailerGroup, 0.15, 0.18, 1.66, matChrome, -4.18, 0.68, 0);
      addBox(trailerGroup, 0.08, 0.12, 0.24, matTailLight, -4.22, 0.7, 0.64, false);
      addBox(trailerGroup, 0.08, 0.12, 0.24, matTailLight, -4.22, 0.7, -0.64, false);

      // Side underrun guard bars
      addBox(trailerGroup, 2.2, 0.08, 0.05, matChrome, -0.8, 0.52, 0.78);
      addBox(trailerGroup, 2.2, 0.08, 0.05, matChrome, -0.8, 0.52, -0.78);

      // 3-Axle trailer bogie
      const axleXs = [-2.55, -3.22, -3.88];
      axleXs.forEach((ax) => {
        trailerGroup.add(createWheel(ax, 0.42, 0.75, true));
        trailerGroup.add(createWheel(ax, 0.42, -0.75, true));
      });

      if (mode === "reefer") {
        const matWhite = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.25,
          metalness: 0.1,
        });
        const matIceAccent = new THREE.MeshStandardMaterial({
          color: 0x0284c7,
          roughness: 0.3,
          metalness: 0.2,
        });
        const matOkLed = new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x10b981,
          emissiveIntensity: 0.85,
        });

        // Insulated white box
        addBox(trailerGroup, 5.88, 2.02, 1.72, matWhite, -1.25, 1.92, 0);
        // Cold-chain blue stripe
        addBox(trailerGroup, 5.9, 0.16, 1.74, matIceAccent, -1.25, 1.25, 0, false);
        // Rear stainless doors frame
        addBox(trailerGroup, 0.08, 2.04, 1.74, matChrome, -4.19, 1.92, 0, false);

        // Front Thermo King / Carrier refrigeration unit
        addBox(trailerGroup, 0.34, 1.25, 1.24, matWhite, 1.82, 2.15, 0);
        addBox(trailerGroup, 0.36, 0.7, 0.88, matChassis, 1.84, 2.24, 0, false);
        addBox(trailerGroup, 0.38, 0.08, 0.14, matOkLed, 1.85, 1.72, 0.42, false);
      } else if (mode === "tautliner") {
        const matCurtain = new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          roughness: 0.55,
          metalness: 0.12,
        });
        const matRoof = new THREE.MeshStandardMaterial({
          color: 0xf8fafc,
          roughness: 0.4,
        });

        // Front & rear rigid bulkheads
        addBox(trailerGroup, 0.12, 2.02, 1.72, matChrome, 1.64, 1.92, 0);
        addBox(trailerGroup, 0.12, 2.02, 1.72, matChrome, -4.14, 1.92, 0);
        // White sliding roof
        addBox(trailerGroup, 5.88, 0.14, 1.74, matRoof, -1.25, 2.88, 0);
        // Blue side curtains
        addBox(trailerGroup, 5.76, 1.92, 1.7, matCurtain, -1.25, 1.88, 0);
        // Vertical tension straps
        for (let sx = -3.7; sx <= 1.3; sx += 0.72) {
          addBox(trailerGroup, 0.05, 1.82, 1.73, matChrome, sx, 1.86, 0, false);
        }
      } else if (mode === "container") {
        const matContainer = new THREE.MeshStandardMaterial({
          color: 0xea580c,
          roughness: 0.45,
          metalness: 0.25,
        });
        // 40' High Cube corrugated container
        addBox(trailerGroup, 5.72, 1.92, 1.66, matContainer, -1.28, 1.88, 0);
        // Vertical corrugation ribs
        for (let rx = -3.9; rx <= 1.35; rx += 0.35) {
          addBox(trailerGroup, 0.09, 1.84, 1.7, matContainer, rx, 1.88, 0, false);
        }
        // Twist-lock bolsters
        addBox(trailerGroup, 0.2, 0.12, 1.74, matAmber, 1.54, 0.9, 0, false);
        addBox(trailerGroup, 0.2, 0.12, 1.74, matAmber, -4.08, 0.9, 0, false);
      }
    }

    buildTrailer(currentMode);

    // Center the whole truck nicely on turntable
    truckGroup.position.set(0.1, 0, 0);
    truckGroup.rotation.y = -0.35;

    // Orbit Controls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 6.5;
    controls.maxDistance = 15.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minPolarAngle = 0.22;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.95;
    controls.target.set(0, 1.4, 0);

    controls.addEventListener("start", () => {
      controls.autoRotate = false;
    });

    function animate() {
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    // Responsive resize
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Expose mode switcher for UI buttons
    window.setTruckTrailerMode = function (mode) {
      if (mode === currentMode) return;
      currentMode = mode;
      buildTrailer(mode);
      // Small kinetic nudge
      truckGroup.rotation.y += 0.18;
    };
  } catch (err) {
    console.warn("3D WebGL unavailable, using fallback:", err);
    if (fallback) fallback.hidden = false;
  }
})();
