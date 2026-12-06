import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeHeroAccentProps {
  className?: string;
}

/**
 * Lightweight interactive Three.js floating geometric rings & subtle lavender particles
 * tailored for the dark #121212 studio theme.
 */
export function ThreeHeroAccent({ className = '' }: ThreeHeroAccentProps) {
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
    camera.position.z = 8.5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle geometric wireframe sphere motif matching Dribbble orbital rings
    const wireGeom = new THREE.TorusGeometry(2.1, 0.015, 12, 72);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
    });
    const ring1 = new THREE.Mesh(wireGeom, wireMat);
    ring1.position.set(3.2, -0.3, -1.8);
    ring1.rotation.x = 0.7;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.012, 12, 64),
      new THREE.MeshBasicMaterial({
        color: 0xb886ff,
        transparent: true,
        opacity: 0.16,
      })
    );
    ring2.position.set(3.2, -0.3, -1.8);
    ring2.rotation.y = 0.9;
    group.add(ring2);

    // Subtle ambient particle dust
    const count = 56;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const ptsGeom = new THREE.BufferGeometry();
    ptsGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xb886ff,
      size: 0.045,
      transparent: true,
      opacity: 0.4,
    });
    const points = new THREE.Points(ptsGeom, ptsMat);
    group.add(points);

    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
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
      ring1.rotation.z += 0.0018;
      ring2.rotation.x += 0.0022;
      points.rotation.y += 0.0006;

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
      ring2.geometry.dispose();
      (ring2.material as THREE.Material).dispose();
      ptsGeom.dispose();
      ptsMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
