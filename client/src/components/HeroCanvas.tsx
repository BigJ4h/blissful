/* ============================================================
   BLISSFUL — Three.js Hero Canvas
   Design: Minimal abstract — matte gold orb + sparse particles
   Philosophy: Subtle depth, not spectacle. Background, not foreground.
   ============================================================ */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  scrollY: number;
}

export default function HeroCanvas({ scrollY }: HeroCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    particles: THREE.Points;
    orb: THREE.Mesh;
    animFrame: number;
    clock: THREE.Clock;
  } | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x080808, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    mount.appendChild(renderer.domElement);

    // === SPARSE PARTICLE FIELD — subtle, not distracting ===
    const particleCount = 800;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 4 + Math.random() * 10;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.025,
      color: 0x212529,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // === ABSTRACT MATTE GOLD ORB — minimal, elegant ===
    const orbGeo = new THREE.SphereGeometry(1.2, 64, 64);
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0x212529,
      roughness: 0.92,
      metalness: 0.08,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.set(1.5, 0.5, -1);
    scene.add(orb);

    // === LIGHTING — soft, directional ===
    const ambient = new THREE.AmbientLight(0x111111, 0.8);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xF2EDE4, 1.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x212529, 0.4);
    fillLight.position.set(-5, -2, 2);
    scene.add(fillLight);

    const clock = new THREE.Clock();
    let animFrame = 0;
    let mouseX = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    sceneRef.current = { camera, renderer, particles, orb, animFrame, clock };

    // === ANIMATION — slow, smooth ===
    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Very slow particle drift
      particles.rotation.y = elapsed * 0.018 + mouseX * 0.03;
      particles.rotation.x = elapsed * 0.008;

      // Orb — slow float
      orb.position.y = 0.5 + Math.sin(elapsed * 0.4) * 0.15;
      orb.rotation.y = elapsed * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animFrame);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Scroll-based subtle camera drift
  useEffect(() => {
    if (!sceneRef.current) return;
    const { camera } = sceneRef.current;
    const scrollProgress = Math.min(scrollY / window.innerHeight, 1);
    camera.position.z = 7 - scrollProgress * 1.5;
    camera.position.y = scrollProgress * 0.8;
  }, [scrollY]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: '#080808' }}
    />
  );
}
