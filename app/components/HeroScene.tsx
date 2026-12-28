"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * HeroScene — Scroll-scrubbed urban-cyber lattice & concentric HUD rings.
 * Directly reads scrollProgressRef inside the rAF loop so scroll zoom/rotation
 * runs at 60fps with zero React re-renders.
 */
export default function HeroScene({ scrollProgressRef }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0.6, 0.15, 5.8);

    const isNarrowInit = window.innerWidth < 768;
    const renderer = new THREE.WebGLRenderer({
      antialias: !isNarrowInit,
      alpha: true,
      powerPreference: isNarrowInit ? "default" : "high-performance",
    });
    renderer.setPixelRatio(isNarrowInit ? 1 : Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(1.2, 0.05, 0);
    scene.add(group);

    // Core faceted wireframe icosahedron (electric cyan)
    const icoGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.42,
    });
    const coreWire = new THREE.LineSegments(wireGeo, wireMat);
    group.add(coreWire);

    // Dark obsidian inner core so rear edges read with depth
    const innerGeo = new THREE.IcosahedronGeometry(1.05, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x08090d,
      transparent: true,
      opacity: 0.72,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerCore);

    // Outer tilted orbital ring (acid volt)
    const ringOuterGeo = new THREE.TorusGeometry(2.15, 0.018, 8, 96);
    const ringOuterMat = new THREE.MeshBasicMaterial({
      color: 0xd8ff2a,
      transparent: true,
      opacity: 0.85,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.x = Math.PI * 0.36;
    ringOuter.rotation.y = -0.25;
    group.add(ringOuter);

    // Secondary counter-ring (signal coral)
    const ringInnerGeo = new THREE.TorusGeometry(1.78, 0.012, 8, 80);
    const ringInnerMat = new THREE.MeshBasicMaterial({
      color: 0xff2a6d,
      transparent: true,
      opacity: 0.72,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.x = -Math.PI * 0.3;
    ringInner.rotation.y = 0.45;
    group.add(ringInner);

    // Perspective horizon grid beneath the core
    const gridHelper = new THREE.GridHelper(16, 18, 0x00f0ff, 0x1b2438);
    gridHelper.position.set(0, -2.15, -1.2);
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    scene.add(gridHelper);

    // Orbiting depth shards / particles (trimmed on phones for smooth 60fps hero)
    const particleCount = isNarrowInit ? 80 : 180;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x00f0ff);
    const cVolt = new THREE.Color(0xd8ff2a);
    const cCoral = new THREE.Color(0xff2a6d);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.9 + Math.random() * 2.8;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const pick = i % 5 === 0 ? cVolt : i % 7 === 0 ? cCoral : cCyan;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    // Smooth mouse & scroll targets
    let mouseX = 0;
    let mouseY = 0;
    let smoothP = 0;
    let raf = 0;
    let running = true;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize, { passive: true });

    const startTime = performance.now();

    const renderFrame = () => {
      const elapsed = prefersReduced ? 0 : (performance.now() - startTime) / 1000;
      const targetP = scrollProgressRef.current;
      smoothP += (targetP - smoothP) * 0.12;

      // Mobile shifts the lattice toward center so it frames behind headline
      const isNarrow = container.clientWidth < 768;
      group.position.x = isNarrow ? 0 : 1.35 - smoothP * 1.1;
      group.position.y = isNarrow ? 0.4 - smoothP * 0.5 : 0.05 + smoothP * 0.25;

      // Scroll-driven portal fly-in!
      camera.position.z = 5.8 - smoothP * 3.15;
      camera.position.y = 0.15 - smoothP * 0.4;
      gridHelper.position.z = -1.2 + smoothP * 2.6;

      // Core rotation scrubbed by scroll + gentle ambient spin
      coreWire.rotation.y = elapsed * 0.14 + smoothP * 2.8 + mouseX * 0.3;
      coreWire.rotation.x = elapsed * 0.08 + smoothP * 1.1 + mouseY * 0.2;
      innerCore.rotation.copy(coreWire.rotation);

      ringOuter.rotation.z = elapsed * 0.2 + smoothP * 3.2;
      ringOuter.scale.setScalar(1 + smoothP * 0.68);
      ringInner.rotation.z = -elapsed * 0.28 - smoothP * 2.4;
      ringInner.scale.setScalar(1 + smoothP * 0.42);

      particles.rotation.y = elapsed * 0.05 + smoothP * 1.4;
      particles.rotation.x = smoothP * 0.6;

      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!running) return;
      renderFrame();
      raf = requestAnimationFrame(animate);
    };

    if (prefersReduced) {
      renderFrame();
    } else {
      animate();
    }

    let inView = true;
    const syncRun = () => {
      if (prefersReduced) return;
      const shouldRun = !document.hidden && inView;
      if (shouldRun && !running) {
        running = true;
        animate();
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };
    const handleVisibility = syncRun;
    document.addEventListener("visibilitychange", handleVisibility);

    // Pause hero WebGL completely when scrolled past #hero
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        syncRun();
      },
      { rootMargin: "150px 0px" }
    );
    io.observe(container);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", handleVisibility);

      renderer.dispose();
      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringOuterGeo.dispose();
      ringOuterMat.dispose();
      ringInnerGeo.dispose();
      ringInnerMat.dispose();
      gridHelper.geometry.dispose();
      gridMats.forEach((m) => m.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return <div ref={containerRef} className="hero-3d-scene" aria-hidden="true" />;
}
