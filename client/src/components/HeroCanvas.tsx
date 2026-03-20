/* ============================================================
   BLISSFUL — Three.js Hero Canvas
   Design: Dark void with floating particles, scroll-based camera movement
   Philosophy: Product emerges from darkness — luxury reveal
   ============================================================ */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  scrollY: number;
}

export default function HeroCanvas({ scrollY }: HeroCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    particles: THREE.Points;
    jeansGroup: THREE.Group;
    animFrame: number;
    clock: THREE.Clock;
  } | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.035);

    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x080808, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    mount.appendChild(renderer.domElement);

    // === PARTICLE FIELD ===
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const goldColor = new THREE.Color(0xC9A84C);
    const chromeColor = new THREE.Color(0xA8A8A8);
    const whiteColor = new THREE.Color(0xF2EDE4);

    for (let i = 0; i < particleCount; i++) {
      // Spread in a sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 8;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Mix gold, chrome, and white particles
      const rand = Math.random();
      const c = rand < 0.3 ? goldColor : rand < 0.6 ? chromeColor : whiteColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = Math.random() * 3 + 0.5;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // === JEANS 3D REPRESENTATION ===
    const jeansGroup = new THREE.Group();

    // Denim material with fabric-like roughness
    const legMat = new THREE.MeshStandardMaterial({
      color: 0x8B6914,
      roughness: 0.82,
      metalness: 0.03,
    });
    const waistMat = new THREE.MeshStandardMaterial({
      color: 0x6A4A0A,
      roughness: 0.88,
      metalness: 0.02,
    });
    const pocketMat = new THREE.MeshStandardMaterial({ color: 0x5A3C08, roughness: 0.95 });
    const rivetMat = new THREE.MeshStandardMaterial({ color: 0xC9A84C, metalness: 0.95, roughness: 0.08 });
    const loopMat = new THREE.MeshStandardMaterial({ color: 0x4A3006, roughness: 0.9 });

    // Waistband — slightly wider for wide-leg look
    const waistGeo = new THREE.CylinderGeometry(0.75, 0.70, 0.20, 32);
    const waist = new THREE.Mesh(waistGeo, waistMat);
    waist.position.y = 1.05;
    jeansGroup.add(waist);

    // Wide legs — flared at bottom (wide-leg silhouette)
    const leftLegGeo = new THREE.CylinderGeometry(0.32, 0.52, 2.0, 24);
    const leftLeg = new THREE.Mesh(leftLegGeo, legMat);
    leftLeg.position.set(-0.34, -0.05, 0);
    jeansGroup.add(leftLeg);

    const rightLegGeo = new THREE.CylinderGeometry(0.32, 0.52, 2.0, 24);
    const rightLeg = new THREE.Mesh(rightLegGeo, legMat);
    rightLeg.position.set(0.34, -0.05, 0);
    jeansGroup.add(rightLeg);

    // Crotch connector
    const crotchGeo = new THREE.SphereGeometry(0.40, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const crotch = new THREE.Mesh(crotchGeo, legMat);
    crotch.position.set(0, 0.92, 0);
    crotch.rotation.x = Math.PI;
    jeansGroup.add(crotch);

    // Front pockets
    const frontPocketGeo = new THREE.BoxGeometry(0.25, 0.20, 0.03);
    [-0.4, 0.4].forEach((x) => {
      const fp = new THREE.Mesh(frontPocketGeo, pocketMat);
      fp.position.set(x, 0.72, 0.68);
      jeansGroup.add(fp);
    });

    // Back pockets
    const backPocketGeo = new THREE.BoxGeometry(0.24, 0.20, 0.02);
    [-0.3, 0.3].forEach((x) => {
      const bp = new THREE.Mesh(backPocketGeo, pocketMat);
      bp.position.set(x, 0.55, -0.68);
      jeansGroup.add(bp);
    });

    // Belt loops
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const loopGeo = new THREE.BoxGeometry(0.045, 0.14, 0.045);
      const loop = new THREE.Mesh(loopGeo, loopMat);
      loop.position.set(Math.sin(angle) * 0.70, 1.08, Math.cos(angle) * 0.70);
      jeansGroup.add(loop);
    }

    // Gold rivets
    const rivetGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.04, 12);
    const rivetPositions = [
      [0, 1.12, 0.72], [-0.42, 0.82, 0.62], [0.42, 0.82, 0.62]
    ];
    rivetPositions.forEach(([x, y, z]) => {
      const r = new THREE.Mesh(rivetGeo, rivetMat);
      r.position.set(x, y, z);
      r.rotation.x = Math.PI / 2;
      jeansGroup.add(r);
    });

    // Blissful patch — gold plane on back
    const patchGeo = new THREE.PlaneGeometry(0.4, 0.15);
    const patchMat = new THREE.MeshStandardMaterial({
      color: 0xC9A84C,
      metalness: 0.6,
      roughness: 0.3,
    });
    const patch = new THREE.Mesh(patchGeo, patchMat);
    patch.position.set(0, 0.75, -0.70);
    patch.rotation.x = Math.PI;
    jeansGroup.add(patch);

    // Gold glow ring beneath jeans
    const ringGeo = new THREE.TorusGeometry(1.0, 0.02, 8, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xC9A84C, transparent: true, opacity: 0.3 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = -1.1;
    ring.rotation.x = Math.PI / 2;
    jeansGroup.add(ring);

    jeansGroup.position.set(0, -0.2, 0);
    scene.add(jeansGroup);

    // === LIGHTING ===
    // Ambient — very subtle
    const ambient = new THREE.AmbientLight(0x111111, 0.5);
    scene.add(ambient);

    // Key light — warm gold from top-right
    const keyLight = new THREE.DirectionalLight(0xE8C96A, 3.0);
    keyLight.position.set(3, 4, 3);
    scene.add(keyLight);

    // Fill light — cool chrome from left
    const fillLight = new THREE.DirectionalLight(0xA8B8C8, 1.0);
    fillLight.position.set(-4, 0, 2);
    scene.add(fillLight);

    // Rim light — subtle gold from behind
    const rimLight = new THREE.DirectionalLight(0xC9A84C, 1.5);
    rimLight.position.set(0, -2, -4);
    scene.add(rimLight);

    // Point light for glow effect
    const pointLight = new THREE.PointLight(0xC9A84C, 2, 8);
    pointLight.position.set(0, 2, 3);
    scene.add(pointLight);

    const clock = new THREE.Clock();
    let animFrame = 0;
    let mouseX = 0;
    let mouseY = 0;

    // Mouse parallax on the 3D model
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Store refs
    sceneRef.current = { scene, camera, renderer, particles, jeansGroup, animFrame, clock };

    // === ANIMATION LOOP ===
    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Rotate particles slowly + mouse parallax
      particles.rotation.y = elapsed * 0.05 + mouseX * 0.05;
      particles.rotation.x = elapsed * 0.02 + mouseY * 0.03;

      // Jeans rotation — slow auto-rotate + floating
      jeansGroup.rotation.y = elapsed * 0.35;
      jeansGroup.position.y = -0.2 + Math.sin(elapsed * 0.7) * 0.10;

      // Subtle point light pulse
      pointLight.intensity = 2 + Math.sin(elapsed * 1.5) * 0.6;
      
      // Ring pulse opacity
      const ringMesh = jeansGroup.children.find(c => c instanceof THREE.Mesh && (c as THREE.Mesh).geometry instanceof THREE.TorusGeometry) as THREE.Mesh | undefined;
      if (ringMesh) {
        ((ringMesh as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.15 + Math.sin(elapsed * 1.2) * 0.15;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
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

  // Scroll-based camera movement
  useEffect(() => {
    if (!sceneRef.current) return;
    const { camera } = sceneRef.current;
    const scrollProgress = Math.min(scrollY / window.innerHeight, 1);
    camera.position.z = 6 - scrollProgress * 2;
    camera.position.y = scrollProgress * 1.5;
    camera.rotation.x = -scrollProgress * 0.15;
  }, [scrollY]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: '#080808' }}
    />
  );
}
