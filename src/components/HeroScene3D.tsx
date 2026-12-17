import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 5.4);

    const group = new THREE.Group();
    scene.add(group);

    // Core precision faceted polyhedron
    const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const coreWire = new THREE.WireframeGeometry(coreGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.72,
    });
    const coreMesh = new THREE.LineSegments(coreWire, coreMat);
    group.add(coreMesh);

    // Inner dark metallic solid to anchor depth
    const innerGeo = new THREE.OctahedronGeometry(0.86, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0d1526,
      metalness: 0.85,
      roughness: 0.25,
      flatShading: true,
    });
    const innerSolid = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerSolid);

    // Precision architectural orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.012, 8, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.14;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.42, 0.008, 8, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.2;
    group.add(ring2);

    // Subtle spatial vertex nodes
    const nodesGeo = new THREE.BufferGeometry();
    const nodeCount = 48;
    const positions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;
      const r = 2.65;
      positions[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const points = new THREE.Points(nodesGeo, nodesMat);
    group.add(points);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.2);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xf4f6fa, 1.1);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    let pointerX = 0;
    let pointerY = 0;
    let isVisible = true;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;
      const elapsed = clock.getElapsedTime();
      coreMesh.rotation.y = elapsed * 0.18 + pointerX * 0.35;
      coreMesh.rotation.x = elapsed * 0.11 + pointerY * 0.25;
      innerSolid.rotation.y = -elapsed * 0.22;
      innerSolid.rotation.z = elapsed * 0.12;
      ring1.rotation.z = elapsed * 0.09;
      ring2.rotation.y = -elapsed * 0.07;
      points.rotation.y = elapsed * 0.05;
      group.position.y = Math.sin(elapsed * 0.9) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      coreGeo.dispose();
      coreWire.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      renderer?.dispose();
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 320 320" className="h-72 w-72 text-[#3B82F6]" aria-hidden="true">
          <circle cx="160" cy="160" r="128" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
          <circle cx="160" cy="160" r="96" fill="none" stroke="#94A3B8" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
          <polygon points="160,44 260,102 260,218 160,276 60,218 60,102" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="160,82 226,120 226,200 160,238 94,200 94,120" fill="#0D1526" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="h-[340px] w-full sm:h-[420px] lg:h-[480px]"
      aria-label="Interactive 3D architectural geometry representing 52 Tech Solutions engineering systems"
    />
  );
}
