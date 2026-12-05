import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeHeroAccentProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Lightweight interactive Three.js floating geometric grid & mint-green particles.
 * Gracefully skips if WebGL is unavailable or reduced-motion is preferred.
 */
export function ThreeHeroAccent({
  variant = 'light',
  className = '',
}: ThreeHeroAccentProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle geometric wireframe accent (icosahedron)
    const wireGeom = new THREE.IcosahedronGeometry(variant === 'dark' ? 2.1 : 1.5, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: variant === 'dark' ? 0x00e08a : 0xd1d5db,
      wireframe: true,
      transparent: true,
      opacity: variant === 'dark' ? 0.14 : 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    wireMesh.position.set(variant === 'dark' ? 2.8 : 2.6, variant === 'dark' ? 0.4 : -0.4, -1.5);
    group.add(wireMesh);

    // Floating minimal particle field
    const count = variant === 'dark' ? 70 : 42;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const ptsGeom = new THREE.BufferGeometry();
    ptsGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0x00e08a,
      size: variant === 'dark' ? 0.065 : 0.055,
      transparent: true,
      opacity: variant === 'dark' ? 0.55 : 0.45,
    });
    const points = new THREE.Points(ptsGeom, ptsMat);
    group.add(points);

    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      wireMesh.rotation.x += 0.002;
      wireMesh.rotation.y += 0.003;
      points.rotation.y += 0.0008;

      group.rotation.y += (mouseX * 0.35 - group.rotation.y) * 0.04;
      group.rotation.x += (-mouseY * 0.25 - group.rotation.x) * 0.04;
      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      wireGeom.dispose();
      wireMat.dispose();
      ptsGeom.dispose();
      ptsMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
