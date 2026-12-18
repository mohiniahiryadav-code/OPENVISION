import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Layers, RotateCcw, Wifi, Camera, Cpu, BatteryCharging } from 'lucide-react';

const COMPONENTS = [
  {
    id: 'camera',
    name: 'OV2640 Camera Module',
    spec: '2MP • 160° Wide-Angle • UXGA/VGA MJPEG',
    icon: Camera,
    desc: 'Mounted at the temple-front junction for natural eye-level first-person capture.',
  },
  {
    id: 'esp32',
    name: 'ESP32-CAM & MCU Core',
    spec: 'Dual-Core 240MHz • 4MB PSRAM • Wi-Fi 802.11 b/g/n',
    icon: Cpu,
    desc: 'Processes JPEG frame buffers and hosts the local HTTP/MJPEG streaming server.',
  },
  {
    id: 'battery',
    name: 'LiPo Battery Compartment',
    spec: '3.7V 500mAh • TP4056 USB-C • ~2.5h Stream',
    icon: BatteryCharging,
    desc: 'Balanced on the left temple arm to offset camera weight for all-day comfort.',
  },
  {
    id: 'wifi',
    name: '2.4GHz Wireless Transceiver',
    spec: 'Local Wi-Fi Stream • <120ms LAN Latency',
    icon: Wifi,
    desc: 'Transmits live frames to the OpenVision Dashboard or FastAPI AI Vision Lab.',
  },
];

export default function SmartGlasses3D() {
  const mountRef = useRef(null);
  const [exploded, setExploded] = useState(false);
  const [selectedPart, setSelectedPart] = useState('camera');
  const [autoRotate, setAutoRotate] = useState(true);

  const stateRef = useRef({ exploded: false, autoRotate: true, selectedPart: 'camera' });
  useEffect(() => {
    stateRef.current = { exploded, autoRotate, selectedPart };
  }, [exploded, autoRotate, selectedPart]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.4, 0.9, 5.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xb6f2d0, 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x83e1b1, 1.2);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Root glasses group
    const glasses = new THREE.Group();
    scene.add(glasses);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x16221f,
      metalness: 0.65,
      roughness: 0.28,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x83e1b1,
      emissive: 0x83e1b1,
      emissiveIntensity: 0.45,
      metalness: 0.4,
      roughness: 0.2,
    });
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0x83e1b1,
      transparent: true,
      opacity: 0.22,
      roughness: 0.08,
      metalness: 0.1,
    });
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x0b3d2b,
      metalness: 0.35,
      roughness: 0.5,
    });
    const batteryMat = new THREE.MeshStandardMaterial({
      color: 0x263832,
      metalness: 0.7,
      roughness: 0.35,
    });

    // Front Frame + Bridge + Lenses
    const frontGroup = new THREE.Group();
    const leftRim = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.85, 0.12), frameMat);
    leftRim.position.set(-0.85, 0, 0);
    const rightRim = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.85, 0.12), frameMat);
    rightRim.position.set(0.85, 0, 0);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.12), frameMat);
    bridge.position.set(0, 0.18, 0);

    const leftLens = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.68, 0.04), lensMat);
    leftLens.position.set(-0.85, 0, 0.01);
    const rightLens = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.68, 0.04), lensMat);
    rightLens.position.set(0.85, 0, 0.01);

    frontGroup.add(leftRim, rightRim, bridge, leftLens, rightLens);
    glasses.add(frontGroup);

    // Right Temple + ESP32-CAM PCB
    const espGroup = new THREE.Group();
    const rightTemple = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 2.3), frameMat);
    rightTemple.position.set(1.52, 0.08, -1.15);
    const espBoard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.85), pcbMat);
    espBoard.position.set(1.62, 0.08, -0.75);
    const mcuChip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.22), accentMat);
    mcuChip.position.set(1.67, 0.08, -0.75);
    espGroup.add(rightTemple, espBoard, mcuChip);
    glasses.add(espGroup);

    // Camera Module (OV2640)
    const camGroup = new THREE.Group();
    const camHousing = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.24), frameMat);
    camHousing.position.set(1.58, 0.12, 0.12);
    const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 24), accentMat);
    camLens.rotation.x = Math.PI / 2;
    camLens.position.set(1.58, 0.12, 0.24);
    camGroup.add(camHousing, camLens);
    glasses.add(camGroup);

    // Left Temple + Battery Compartment
    const battGroup = new THREE.Group();
    const leftTemple = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 2.3), frameMat);
    leftTemple.position.set(-1.52, 0.08, -1.15);
    const batteryCell = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.26, 0.95), batteryMat);
    batteryCell.position.set(-1.62, 0.08, -1.1);
    const chargeLed = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 12), accentMat);
    chargeLed.position.set(-1.68, 0.14, -1.55);
    battGroup.add(leftTemple, batteryCell, chargeLed);
    glasses.add(battGroup);

    // Wireless Connectivity Wave Rings + Data Packet
    const wifiGroup = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(0.22, 0.012, 12, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x83e1b1, transparent: true, opacity: 0.7 });
    const ring1 = new THREE.Mesh(ringGeo, ringMat.clone());
    ring1.position.set(1.75, 0.35, -0.75);
    ring1.rotation.y = Math.PI / 2;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.01, 12, 32), ringMat.clone());
    ring2.position.set(1.85, 0.35, -0.75);
    ring2.rotation.y = Math.PI / 2;
    wifiGroup.add(ring1, ring2);
    glasses.add(wifiGroup);

    // Data transmission pulse sphere from camera -> ESP32 -> antenna
    const packet = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xb6f2d0 })
    );
    glasses.add(packet);

    // Interactive pointer drag rotation
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.35;
    let targetRotX = 0.15;

    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX || e.touches?.[0]?.clientX || 0;
      prevY = e.clientY || e.touches?.[0]?.clientY || 0;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const cx = e.clientX || e.touches?.[0]?.clientX || 0;
      const cy = e.clientY || e.touches?.[0]?.clientY || 0;
      targetRotY += (cx - prevX) * 0.008;
      targetRotX = Math.max(-0.7, Math.min(0.7, targetRotX + (cy - prevY) * 0.006));
      prevX = cx;
      prevY = cy;
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { exploded: isExploded, autoRotate: shouldRotate } = stateRef.current;

      if (shouldRotate && !isDragging) {
        targetRotY += 0.004;
      }

      glasses.rotation.y += (targetRotY - glasses.rotation.y) * 0.08;
      glasses.rotation.x += (targetRotX - glasses.rotation.x) * 0.08;

      // Exploded view interpolation
      const exp = isExploded ? 1 : 0;
      frontGroup.position.z += (exp * 0.55 - frontGroup.position.z) * 0.1;
      camGroup.position.x += (exp * 0.55 - camGroup.position.x) * 0.1;
      camGroup.position.z += (exp * 0.35 - camGroup.position.z) * 0.1;
      espGroup.position.x += (exp * 0.45 - espGroup.position.x) * 0.1;
      battGroup.position.x += (-exp * 0.45 - battGroup.position.x) * 0.1;
      wifiGroup.position.x += (exp * 0.6 - wifiGroup.position.x) * 0.1;

      // Pulse wireless waves
      const wave1 = (Math.sin(t * 3) + 1) * 0.5;
      const wave2 = (Math.sin(t * 3 - 1.1) + 1) * 0.5;
      ring1.material.opacity = 0.25 + wave1 * 0.65;
      ring2.material.opacity = 0.15 + wave2 * 0.55;

      // Data transmission packet along temple
      const p = (t * 0.8) % 1;
      packet.position.set(1.62 + exp * 0.45, 0.12, 0.24 - p * 1.1);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  const activeInfo = COMPONENTS.find((c) => c.id === selectedPart) || COMPONENTS[0];

  return (
    <div className="ov-card overflow-hidden relative">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-ov-border bg-ov-surface/80">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#83E1B1] animate-pulse" />
          <span className="text-xs font-mono text-ov-muted uppercase tracking-wider">
            Interactive 3D Hardware Model • Drag to Orbit
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setExploded((e) => !e)}
            className={`px-3 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
              exploded
                ? 'bg-[#83E1B1]/20 border-[#83E1B1] text-[#83E1B1]'
                : 'bg-ov-card border-ov-border text-ov-muted hover:text-ov-text'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {exploded ? 'Assemble' : 'Exploded View'}
          </button>
          <button
            onClick={() => setAutoRotate((r) => !r)}
            className="px-3 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 border border-ov-border bg-ov-card text-ov-muted hover:text-ov-text"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {autoRotate ? 'Pause' : 'Spin'}
          </button>
        </div>
      </div>

      <div ref={mountRef} className="w-full h-[320px] sm:h-[380px] cursor-grab active:cursor-grabbing ov-grid-bg" />

      {/* Technical component callouts */}
      <div className="p-4 border-t border-ov-border bg-ov-surface/70 space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {COMPONENTS.map((comp) => {
            const Icon = comp.icon;
            const active = comp.id === selectedPart;
            return (
              <button
                key={comp.id}
                onClick={() => setSelectedPart(comp.id)}
                className={`p-2.5 rounded-lg border text-left transition-all ${
                  active
                    ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-ov-text'
                    : 'bg-ov-card border-ov-border text-ov-muted hover:border-ov-accent/40'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#83E1B1]' : 'text-ov-muted'}`} />
                  <span className="truncate">{comp.name.split(' ')[0]}</span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="p-3 rounded-lg bg-ov-card border border-ov-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-sm font-display font-semibold text-ov-text">{activeInfo.name}</div>
            <div className="text-xs text-ov-muted mt-0.5">{activeInfo.desc}</div>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#83E1B1]/10 text-[#83E1B1] border border-[#83E1B1]/30 shrink-0">
            {activeInfo.spec}
          </span>
        </div>
      </div>
    </div>
  );
}
