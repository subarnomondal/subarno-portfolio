"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface BlendBind {
  mesh: THREE.Mesh;
  index: number;
  weight: number;
}

interface VrmBlendGroup {
  presetName?: string;
  name?: string;
  binds?: { mesh: number; index: number; weight?: number }[];
}

interface VrmHumanBone {
  bone: string;
  node: number;
}

/**
 * VTuberScene — Loads the user's real CLIO VRM 0.0 avatar (/model.vrm) lazily
 * via Three.js's built-in GLTFLoader (zero extra dependencies).
 * Features neon cyan/volt/coral rim lighting, dynamic anti-T-pose arm drop,
 * breathing sway, cursor head-tracking, VRM Blink/Joy blendshapes, and
 * scroll-linked yaw turn tied to the enclosing `[data-scroll-stage]`.
 */
export default function VTuberScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    let started = false;
    let disposed = false;
    let cleanupScene: (() => void) | null = null;

    const boot = () => {
      if (started || disposed) return;
      started = true;
      setStatus("loading");

      const stageEl = host.closest<HTMLElement>("[data-scroll-stage]");
      const width = Math.max(host.clientWidth, 320);
      const height = Math.max(host.clientHeight, 480);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 40);
      camera.position.set(0, 1.32, 2.35);
      camera.lookAt(0, 1.24, 0);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      host.appendChild(renderer.domElement);

      // Neon ANANTA-inspired studio rim lighting
      const hemi = new THREE.HemisphereLight(0xdaf4ff, 0x181c2b, 1.25);
      scene.add(hemi);

      const key = new THREE.DirectionalLight(0xffffff, 1.7);
      key.position.set(1.2, 2.4, 2.6);
      scene.add(key);

      const cyanRim = new THREE.DirectionalLight(0x00f0ff, 2.5);
      cyanRim.position.set(-2.5, 1.6, -1.2);
      scene.add(cyanRim);

      const voltRim = new THREE.DirectionalLight(0xd8ff2a, 2.0);
      voltRim.position.set(2.4, 2.0, -1.5);
      scene.add(voltRim);

      const coralBounce = new THREE.DirectionalLight(0xff2a6d, 0.95);
      coralBounce.position.set(0.4, -0.6, 1.4);
      scene.add(coralBounce);

      // Subtle holographic halo rings floating behind the avatar
      const haloGroup = new THREE.Group();
      haloGroup.position.set(0, 1.36, -0.45);
      const ringA = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.008, 8, 72),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.5 })
      );
      const ringB = new THREE.Mesh(
        new THREE.TorusGeometry(0.76, 0.006, 8, 72),
        new THREE.MeshBasicMaterial({ color: 0xd8ff2a, transparent: true, opacity: 0.42 })
      );
      haloGroup.add(ringA, ringB);
      scene.add(haloGroup);

      // Model state
      let rootGroup: THREE.Group | null = null;
      let spine: THREE.Object3D | null = null;
      let chest: THREE.Object3D | null = null;
      let neck: THREE.Object3D | null = null;
      let head: THREE.Object3D | null = null;
      let leftArm: THREE.Object3D | null = null;
      let rightArm: THREE.Object3D | null = null;
      const baseArmZ = { l: 1.16, r: -1.16 };
      const blinkBinds: BlendBind[] = [];
      const joyBinds: BlendBind[] = [];

      const applyBinds = (binds: BlendBind[], value: number) => {
        for (const b of binds) {
          if (b.mesh.morphTargetInfluences && b.index < b.mesh.morphTargetInfluences.length) {
            b.mesh.morphTargetInfluences[b.index] = value * b.weight;
          }
        }
      };

      const loader = new GLTFLoader();
      loader.load(
        "/model.vrm",
        (gltf) => {
          if (disposed) return;

          const model = gltf.scene;
          // VRM 0.0 models face -Z; rotate to face the camera cleanly
          model.rotation.y = Math.PI;

          // Collect bone nodes via VRM metadata first, then fallback by name
          const rawJson = (
            gltf.parser as unknown as {
              json?: {
                nodes?: { name?: string }[];
                meshes?: { name?: string }[];
                extensions?: {
                  VRM?: {
                    humanoid?: { humanBones?: VrmHumanBone[] };
                    blendShapeMaster?: { blendShapeGroups?: VrmBlendGroup[] };
                  };
                };
              };
            }
          ).json;

          const nodeByName = new Map<string, THREE.Object3D>();
          const meshNodes: THREE.Mesh[] = [];
          model.traverse((obj) => {
            if (obj.name) nodeByName.set(obj.name, obj);
            if ((obj as THREE.Mesh).isMesh) {
              const mesh = obj as THREE.Mesh;
              mesh.frustumCulled = false;
              meshNodes.push(mesh);
            }
          });

          const vrmBones = rawJson?.extensions?.VRM?.humanoid?.humanBones ?? [];
          const findBone = (preset: string, fallback: string) => {
            const match = vrmBones.find((b) => b.bone === preset);
            const nodeName = match ? rawJson?.nodes?.[match.node]?.name : fallback;
            return (nodeName && nodeByName.get(nodeName)) || nodeByName.get(fallback) || null;
          };

          spine = findBone("spine", "J_Bip_C_Spine");
          chest = findBone("chest", "J_Bip_C_Chest");
          neck = findBone("neck", "J_Bip_C_Neck");
          head = findBone("head", "J_Bip_C_Head");
          leftArm = findBone("leftUpperArm", "J_Bip_L_UpperArm");
          rightArm = findBone("rightUpperArm", "J_Bip_R_UpperArm");
          const leftLower = findBone("leftLowerArm", "J_Bip_L_LowerArm");
          const rightLower = findBone("rightLowerArm", "J_Bip_R_LowerArm");

          // Mount & frame using bounding box so head -> hips fits elegantly
          const wrapper = new THREE.Group();
          wrapper.add(model);
          scene.add(wrapper);
          rootGroup = wrapper;

          model.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(model);
          const heightWorld = Math.max(box.max.y - box.min.y, 0.5);
          const headPos = new THREE.Vector3();
          if (head) {
            head.getWorldPosition(headPos);
          } else {
            headPos.set(0, box.max.y * 0.85, 0);
          }

          camera.position.set(0, headPos.y - heightWorld * 0.04, heightWorld * 1.15);
          camera.lookAt(0, headPos.y - heightWorld * 0.09, 0);
          haloGroup.position.set(0, headPos.y + 0.02, -0.45);

          // Dynamically pick Z-rotation sign that drops arms downward (prevents inverted T-pose)
          const relaxArm = (
            upper: THREE.Object3D | null,
            lower: THREE.Object3D | null,
            side: "l" | "r"
          ) => {
            if (!upper) return;
            const child = lower ?? upper.children[0];
            if (!child) return;

            const startY = new THREE.Vector3();
            const endPosY = new THREE.Vector3();
            const endNegY = new THREE.Vector3();
            upper.updateMatrixWorld(true);
            upper.getWorldPosition(startY);

            upper.rotation.z = 1.18;
            upper.updateMatrixWorld(true);
            child.getWorldPosition(endPosY);

            upper.rotation.z = -1.18;
            upper.updateMatrixWorld(true);
            child.getWorldPosition(endNegY);

            const targetZ = endPosY.y < endNegY.y ? 1.18 : -1.18;
            upper.rotation.z = targetZ;
            upper.rotation.x = 0.08;
            baseArmZ[side] = targetZ;

            if (lower) {
              lower.rotation.x = -0.18;
            }
          };

          relaxArm(leftArm, leftLower, "l");
          relaxArm(rightArm, rightLower, "r");

          // Bind VRM Blink & subtle Joy blendshapes dynamically
          const groups = rawJson?.extensions?.VRM?.blendShapeMaster?.blendShapeGroups ?? [];
          const bindGroup = (preset: string, target: BlendBind[]) => {
            const grp = groups.find(
              (g) => g.presetName?.toLowerCase() === preset || g.name?.toLowerCase() === preset
            );
            if (!grp?.binds) return;
            for (const b of grp.binds) {
              const gMeshName = rawJson?.meshes?.[b.mesh]?.name;
              const matched = meshNodes.filter(
                (m) =>
                  (gMeshName && (m.name === gMeshName || m.parent?.name === gMeshName)) &&
                  m.morphTargetInfluences
              );
              const list = matched.length ? matched : meshNodes.filter((m) => m.morphTargetInfluences);
              for (const m of list) {
                target.push({
                  mesh: m,
                  index: b.index,
                  weight: (b.weight ?? 100) / 100,
                });
              }
            }
          };

          bindGroup("blink", blinkBinds);
          bindGroup("joy", joyBinds);
          applyBinds(joyBinds, 0.22);

          setStatus("ready");
        },
        undefined,
        () => {
          if (!disposed) setStatus("error");
        }
      );

      // Mouse gaze tracking & resize
      let mouseX = 0;
      let mouseY = 0;
      const onMouse = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("mousemove", onMouse, { passive: true });

      const onResize = () => {
        if (!host) return;
        const w = Math.max(host.clientWidth, 1);
        const h = Math.max(host.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize, { passive: true });

      let running = true;
      let raf = 0;
      let blinkTimer = 1.8;
      let blinkVal = 0;
      const clock = new THREE.Clock();

      const animate = () => {
        if (!running || disposed) return;
        raf = requestAnimationFrame(animate);

        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.getElapsedTime();

        const rawP = stageEl ? parseFloat(getComputedStyle(stageEl).getPropertyValue("--p")) : 0;
        const p = Number.isFinite(rawP) ? rawP : 0;

        // Halo rings slowly orbit & pulse with scroll
        ringA.rotation.z = t * 0.24 + p * 2.2;
        ringB.rotation.z = -t * 0.18 - p * 1.6;
        ringB.rotation.x = Math.sin(t * 0.4) * 0.25;

        if (rootGroup) {
          // Gentle scroll-synced yaw turn so she faces the timeline as you scroll
          const targetYaw = -0.34 + p * 0.62 + mouseX * 0.08;
          rootGroup.rotation.y += (targetYaw - rootGroup.rotation.y) * 0.06;
          rootGroup.position.y = Math.sin(t * 1.45) * 0.012;
        }

        if (spine) spine.rotation.x = Math.sin(t * 1.3) * 0.016;
        if (chest) chest.rotation.x = Math.sin(t * 1.3 - 0.5) * 0.014;
        if (leftArm) leftArm.rotation.z = baseArmZ.l + Math.sin(t * 1.2) * 0.03;
        if (rightArm) rightArm.rotation.z = baseArmZ.r - Math.sin(t * 1.2) * 0.03;

        if (neck) {
          neck.rotation.y += (mouseX * 0.16 - neck.rotation.y) * 0.08;
          neck.rotation.x += (mouseY * 0.08 - neck.rotation.x) * 0.08;
        }
        if (head) {
          head.rotation.y += (mouseX * 0.22 - head.rotation.y) * 0.08;
          head.rotation.x += (mouseY * 0.1 - head.rotation.x) * 0.08;
          head.rotation.z = Math.sin(t * 0.85) * 0.025;
        }

        // Natural randomized anime blinking
        blinkTimer -= dt;
        if (blinkTimer <= 0) {
          blinkVal = 1;
          blinkTimer = 2.6 + Math.random() * 2.8;
        } else if (blinkVal > 0) {
          blinkVal = Math.max(0, blinkVal - dt * 7.5);
        }
        applyBinds(blinkBinds, blinkVal);

        renderer.render(scene, camera);
      };
      animate();

      const onVis = () => {
        if (document.hidden) {
          running = false;
          cancelAnimationFrame(raf);
        } else {
          running = true;
          animate();
        }
      };
      document.addEventListener("visibilitychange", onVis);

      cleanupScene = () => {
        running = false;
        cancelAnimationFrame(raf);
        window.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVis);
        ringA.geometry.dispose();
        (ringA.material as THREE.Material).dispose();
        ringB.geometry.dispose();
        (ringB.material as THREE.Material).dispose();
        renderer.dispose();
        if (host.contains(renderer.domElement)) {
          host.removeChild(renderer.domElement);
        }
      };
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          boot();
          io.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    io.observe(host);

    return () => {
      disposed = true;
      io.disconnect();
      cleanupScene?.();
    };
  }, []);

  return (
    <div ref={hostRef} className="vtuber-stage" aria-hidden="true">
      {status === "loading" && <span className="vtuber-badge">LOADING CLIO 3D…</span>}
      {status === "ready" && <span className="vtuber-badge vtuber-badge--live">● CLIO // 3D VRM</span>}
    </div>
  );
}
