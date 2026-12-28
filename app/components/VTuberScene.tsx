"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRM, VRMExpressionPresetName, VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";
import {
  VRMAnimation,
  VRMAnimationLoaderPlugin,
  VRMLookAtQuaternionProxy,
  createVRMAnimationClip,
} from "@pixiv/three-vrm-animation";

type ClipName = "Clapping" | "Surprised" | "Jump" | "Blush" | "Thinking" | "Goodbye";

const CLIP_FILES: Record<ClipName, string> = {
  Clapping: "/animations/Clapping.vrma",
  Surprised: "/animations/Surprised.vrma",
  Jump: "/animations/Jump.vrma",
  Blush: "/animations/Blush.vrma",
  Thinking: "/animations/Thinking.vrma",
  Goodbye: "/animations/Goodbye.vrma",
};

// Warm HTTP cache once when approaching #projects (#hobbies) — zero WebGL work on #hobbies
let vrmPrefetched = false;
function prefetchClioAssets() {
  if (vrmPrefetched || typeof window === "undefined") return;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return;
  vrmPrefetched = true;
  const urls = ["/model.vrm", ...Object.values(CLIP_FILES)];
  for (const url of urls) {
    fetch(url, { priority: "low" } as RequestInit).catch(() => {});
  }
}

interface IntroLine {
  code: string;
  title: string;
  line: string;
  clip: ClipName;
  thumb?: string;
  yaw: number;
  happy: number;
  surprised: number;
  angry: number;
  wink: "l" | "r" | null;
  rimHex: number;
  /** Outward Y-axis spread (rad) compensating CLIO's narrower shoulders & longer sleeves */
  armSpread: number;
}

const INTROS: IntroLine[] = [
  {
    code: "00",
    title: "Welcome to the Map!",
    line: "Hi! I'm CLIO — welcome to Rivu's Project Map! Click any sector pin or scroll along, and I'll introduce every build one by one.",
    clip: "Goodbye",
    yaw: -0.18,
    happy: 0.55,
    surprised: 0,
    angry: 0,
    wink: "l",
    rimHex: 0x00f0ff,
    armSpread: 0,
  },
  {
    code: "01",
    title: "AI Interview Simulator",
    line: "Stop 01: An academic group project built for real practice. A FER-2013 CNN reads facial emotions while Sentence Transformers + Gemini API coach your answers at 92% alignment.",
    clip: "Surprised",
    thumb: "/project-interview-ai.jpg",
    yaw: -0.24,
    happy: 0.28,
    surprised: 0.42,
    angry: 0,
    wink: null,
    rimHex: 0x00f0ff,
    armSpread: 0.1,
  },
  {
    code: "02",
    title: "CLIO (That's Me!)",
    line: "Stop 02 — that's me! A local 3D VTuber desktop agent powered by Three.js with FFT lip-sync, 7-day rolling memory, and zero-GPU privacy mode.",
    clip: "Blush",
    thumb: "/project-clio.jpg",
    yaw: -0.06,
    happy: 0.65,
    surprised: 0.08,
    angry: 0,
    wink: "r",
    rimHex: 0xff2a6d,
    armSpread: 0,
  },
  {
    code: "03",
    title: "CursorPilot",
    line: "Stop 03: CursorPilot — a working Windows desktop app you can download right now! This Electron 35 AI browser reads live DOM via CDP (no screenshots!) for QA crawls, 7-stage security audits, and MCP tools.",
    clip: "Thinking",
    thumb: "/project-cursorpilot.jpg",
    yaw: -0.26,
    happy: 0.18,
    surprised: 0.24,
    angry: 0,
    wink: null,
    rimHex: 0xd8ff2a,
    armSpread: 0.22,
  },
  {
    code: "04",
    title: "Project // Classified",
    line: "Stop 04 is top secret! Rivu is building a private full-stack SaaS platform — multi-tenant, offline-resilient, and hardened end to end. No spoilers yet!",
    clip: "Thinking",
    thumb: "/project-classified.jpg",
    yaw: -0.22,
    happy: 0.25,
    surprised: 0.15,
    angry: 0,
    wink: "l",
    rimHex: 0xff2a6d,
    armSpread: 0.2,
  },
  {
    code: "05",
    title: "Web Builds & Sites",
    line: "Stop 05: Production websites Rivu builds — including IronForge Gym and this very 3D Next.js + Three.js portfolio!",
    clip: "Jump",
    thumb: "/project-web-builds.jpg",
    yaw: -0.16,
    happy: 0.48,
    surprised: 0,
    angry: 0.14,
    wink: null,
    rimHex: 0xd8ff2a,
    armSpread: 0,
  },
  {
    code: "06",
    title: "Thanks for Touring!",
    line: "That's the whole tour! Thanks for checking out Rivu's builds. Want to ask a question or collaborate? Scroll down and chat on WhatsApp!",
    clip: "Goodbye",
    yaw: -0.08,
    happy: 0.68,
    surprised: 0,
    angry: 0,
    wink: null,
    rimHex: 0xff2a6d,
    armSpread: 0,
  },
];

interface VTuberSceneProps {
  activeIdx: number;
}

/**
 * VTuberScene — Scoped exclusively to `#projects` (Field Missions).
 * Powered by @pixiv/three-vrm (MToon + live SpringBone hair physics + lookAt gaze)
 * and MIT-licensed .vrma motion-capture clips, synced 1:1 with `activeIdx` so CLIO
 * performs a unique full-body animation for every stop (00–06) without skipping.
 */
export default function VTuberScene({ activeIdx }: VTuberSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [isMobile, setIsMobile] = useState(false);
  const activeIdxRef = useRef(activeIdx);
  const speakTimerRef = useRef(3.2);
  const winkTimerRef = useRef(0.9);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
    speakTimerRef.current = 3.2;
    winkTimerRef.current = INTROS[activeIdx]?.wink ? 0.9 : 0;
  }, [activeIdx]);

  useEffect(() => {
    if (isMobile) return;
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
      const width = Math.max(host.clientWidth, 460);
      const height = Math.max(host.clientHeight, 520);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(26, width / Math.max(height, 1), 0.1, 40);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      // MToon uses 1/PI Lambert irradiance; NoToneMapping + ~PI white key preserves true anime colors
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.toneMappingExposure = 1.0;
      host.appendChild(renderer.domElement);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x3b3348, 0.65));

      const key = new THREE.DirectionalLight(0xffffff, Math.PI * 0.92);
      key.position.set(1.2, 2.2, 2.4);
      scene.add(key);

      const cyanRim = new THREE.DirectionalLight(0x00f0ff, 0.35);
      cyanRim.position.set(-2.6, 1.5, -1.3);
      scene.add(cyanRim);

      const voltRim = new THREE.DirectionalLight(0xd8ff2a, 0.2);
      voltRim.position.set(2.3, 1.9, -1.5);
      scene.add(voltRim);

      // Subtle holographic rings anchored behind her shoulders
      const haloGroup = new THREE.Group();
      const ringAMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.42,
      });
      const ringBMat = new THREE.MeshBasicMaterial({
        color: 0xd8ff2a,
        transparent: true,
        opacity: 0.34,
      });
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.006, 8, 72), ringAMat);
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.004, 8, 72), ringBMat);
      haloGroup.add(ringA, ringB);
      scene.add(haloGroup);

      // Smooth cursor target for VRM eye lookAt
      const lookTarget = new THREE.Object3D();
      lookTarget.position.set(0, 1.25, 2.5);
      scene.add(lookTarget);

      let vrm: VRM | null = null;
      let baseYaw = 0;
      let mixer: THREE.AnimationMixer | null = null;
      let activeAction: THREE.AnimationAction | null = null;
      let prevClip: ClipName | null = null;
      let baseHeadY = 1.25;
      let heightWorld = 1.55;
      let surprisedExprKey: string | null = null;

      const actions = new Map<ClipName, THREE.AnimationAction>();

      const fadeTo = (name: ClipName, fade = 0.45) => {
        const next = actions.get(name);
        if (!next || next === activeAction) return;
        next.reset();
        next.setLoop(THREE.LoopRepeat, Infinity);
        next.fadeIn(fade);
        next.play();
        if (activeAction) activeAction.fadeOut(fade);
        activeAction = next;
      };

      const loader = new GLTFLoader();
      loader.register((parser) => new VRMLoaderPlugin(parser));
      loader.register((parser) => new VRMAnimationLoaderPlugin(parser));

      loader.load(
        "/model.vrm",
        (gltf) => {
          if (disposed) return;
          const loaded = gltf.userData.vrm as VRM | undefined;
          if (!loaded) {
            setStatus("error");
            return;
          }

          VRMUtils.removeUnnecessaryVertices(gltf.scene);
          VRMUtils.combineSkeletons(gltf.scene);
          VRMUtils.rotateVRM0(loaded);
          baseYaw = loaded.scene.rotation.y;

          loaded.scene.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              obj.frustumCulled = false;
            }
          });

          if (loaded.lookAt) {
            loaded.lookAt.target = lookTarget;
            const proxy = new VRMLookAtQuaternionProxy(loaded.lookAt);
            proxy.name = "lookAtQuaternionProxy";
            loaded.scene.add(proxy);
          }

          // VRM 0.0 models often store "Surprised" under its raw name rather than preset
          const em = loaded.expressionManager;
          if (em) {
            if (em.getExpression(VRMExpressionPresetName.Surprised)) {
              surprisedExprKey = VRMExpressionPresetName.Surprised;
            } else if (em.getExpression("Surprised")) {
              surprisedExprKey = "Surprised";
            }
          }

          scene.add(loaded.scene);
          vrm = loaded;

          loaded.scene.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(loaded.scene);
          heightWorld = Math.max(box.max.y - box.min.y, 0.5);
          const headNode = loaded.humanoid?.getNormalizedBoneNode("head");
          const headPos = new THREE.Vector3();
          if (headNode) {
            headNode.getWorldPosition(headPos);
            baseHeadY = headPos.y;
          } else {
            baseHeadY = box.max.y * 0.85;
          }

          cur.camY = baseHeadY - heightWorld * 0.05;
          cur.camZ = heightWorld * 1.48;
          haloGroup.position.set(0, baseHeadY - 0.02, -0.45);

          mixer = new THREE.AnimationMixer(loaded.scene);
          speakTimerRef.current = 3.2;
          setStatus("ready");

          // Load all 6 lightweight MIT .vrma clips in parallel (non-blocking)
          const entries = Object.entries(CLIP_FILES) as [ClipName, string][];
          Promise.allSettled(entries.map(([, url]) => loader.loadAsync(url))).then((results) => {
            if (disposed || !vrm || !mixer) return;
            results.forEach((res, idx) => {
              if (res.status !== "fulfilled") return;
              const name = entries[idx][0];
              const vrmAnims = res.value.userData.vrmAnimations as VRMAnimation[] | undefined;
              if (!vrmAnims?.length) return;
              const clip = createVRMAnimationClip(vrmAnims[0], vrm!);
              actions.set(name, mixer!.clipAction(clip));
            });
            const want = INTROS[Math.max(0, Math.min(INTROS.length - 1, activeIdxRef.current))].clip;
            prevClip = want;
            if (actions.has(want)) fadeTo(want, 0.35);
          });
        },
        undefined,
        () => {
          if (!disposed) setStatus("error");
        }
      );

      let mouseX = 0;
      let mouseY = 0;
      const onMouse = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("mousemove", onMouse, { passive: true });

      const onResize = () => {
        const w = Math.max(host.clientWidth, 1);
        const h = Math.max(host.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize, { passive: true });

      let running = true;
      let raf = 0;
      let nextBlink = 2.0;
      let blinkPhase = -1;
      let blinkDouble = false;

      const cur = {
        yaw: INTROS[0].yaw,
        happy: INTROS[0].happy,
        surprised: INTROS[0].surprised,
        angry: INTROS[0].angry,
        armSpread: INTROS[0].armSpread,
        camX: -0.14,
        camY: 1.15,
        camZ: 2.3,
      };
      const upAxis = new THREE.Vector3(0, 1, 0);
      const xAxis = new THREE.Vector3(1, 0, 0);
      const qSpreadL = new THREE.Quaternion();
      const qSpreadR = new THREE.Quaternion();
      const qHeadLift = new THREE.Quaternion();
      const savedLQ = new THREE.Quaternion();
      const savedRQ = new THREE.Quaternion();
      const savedHeadQ = new THREE.Quaternion();
      const curHeadLift = { val: 0 };
      const curColor = new THREE.Color(INTROS[0].rimHex);
      const targetColor = new THREE.Color(INTROS[0].rimHex);
      const headWorld = new THREE.Vector3();
      let lastTime = performance.now();

      const animate = () => {
        if (!running || disposed) return;
        raf = requestAnimationFrame(animate);

        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const t = now / 1000;
        const intro = INTROS[Math.max(0, Math.min(INTROS.length - 1, activeIdxRef.current))];
        const k = 1 - Math.exp(-dt * 5.2);

        if (intro.clip !== prevClip) {
          prevClip = intro.clip;
          if (actions.has(intro.clip)) fadeTo(intro.clip, 0.45);
        }

        cur.yaw += (intro.yaw - cur.yaw) * k;
        cur.happy += (intro.happy - cur.happy) * k;
        cur.surprised += (intro.surprised - cur.surprised) * k;
        cur.angry += (intro.angry - cur.angry) * k;
        cur.armSpread += (intro.armSpread - cur.armSpread) * k;

        const wantCamZ = heightWorld * (intro.clip === "Jump" ? 1.62 : 1.48);
        cur.camZ += (wantCamZ - cur.camZ) * k;

        const rawP = stageEl ? parseFloat(stageEl.style.getPropertyValue("--p")) : 0;
        const p = Number.isFinite(rawP) ? Math.max(0, Math.min(1, rawP)) : 0;

        // Holographic rings & adaptive accent rim synced per project stop
        targetColor.setHex(intro.rimHex);
        curColor.lerp(targetColor, k);
        cyanRim.color.copy(curColor);
        ringAMat.color.copy(curColor);
        ringA.rotation.z = t * 0.22 + p * 2.1;
        ringB.rotation.z = -t * 0.16 - p * 1.5;
        ringB.rotation.x = Math.sin(t * 0.42) * 0.2;

        if (mixer) mixer.update(dt);
        if (vrm) {
          // Preserve rotateVRM0's Math.PI yaw so VRM 0.0 stays facing the camera (+Z)
          vrm.scene.rotation.y = baseYaw + cur.yaw + Math.sin(t * 0.45) * 0.02 + mouseX * 0.04;

          lookTarget.position.set(
            cur.camX + mouseX * 1.35,
            baseHeadY - mouseY * 0.65,
            cur.camZ + 0.8
          );

          const em = vrm.expressionManager;
          if (em) {
            // Natural syllable-cadence lip-sync when a new project card appears
            if (speakTimerRef.current > 0) {
              speakTimerRef.current = Math.max(0, speakTimerRef.current - dt);
              const env = Math.min(1, speakTimerRef.current * 2.0);
              const syllableGate = Math.sin(t * 7.8) * 0.5 + Math.sin(t * 13.4 + 0.9) * 0.5;
              const activeTalk = syllableGate > -0.15 ? 1 : 0.12;
              em.setValue(
                VRMExpressionPresetName.Aa,
                Math.max(0, Math.sin(t * 15.2) * 0.65 + 0.25) * activeTalk * env
              );
              em.setValue(
                VRMExpressionPresetName.Ih,
                Math.max(0, Math.sin(t * 11.4 + 1.9) * 0.45) * activeTalk * env
              );
              em.setValue(
                VRMExpressionPresetName.Oh,
                Math.max(0, Math.sin(t * 8.6 + 0.8) * 0.35) * activeTalk * env
              );
            } else {
              em.setValue(VRMExpressionPresetName.Aa, 0);
              em.setValue(VRMExpressionPresetName.Ih, 0);
              em.setValue(VRMExpressionPresetName.Oh, 0);
            }

            em.setValue(VRMExpressionPresetName.Happy, cur.happy);
            em.setValue(VRMExpressionPresetName.Angry, cur.angry);
            if (surprisedExprKey) em.setValue(surprisedExprKey, cur.surprised);

            // Cute wink on welcome (00) and self-intro (03)
            let winkVal = 0;
            if (winkTimerRef.current > 0 && intro.wink) {
              winkTimerRef.current = Math.max(0, winkTimerRef.current - dt);
              winkVal = Math.sin((1 - winkTimerRef.current / 0.9) * Math.PI);
            }
            em.setValue(VRMExpressionPresetName.BlinkLeft, intro.wink === "l" ? winkVal : 0);
            em.setValue(VRMExpressionPresetName.BlinkRight, intro.wink === "r" ? winkVal : 0);

            // Realistic 3-phase human blink with 35% double-blink
            let blinkVal = 0;
            if (blinkPhase < 0) {
              nextBlink -= dt;
              if (nextBlink <= 0) {
                blinkPhase = 0;
                blinkDouble = Math.random() < 0.35;
              }
            } else {
              blinkPhase += dt / 0.22;
              if (blinkPhase < 0.34) blinkVal = blinkPhase / 0.34;
              else if (blinkPhase < 0.5) blinkVal = 1;
              else if (blinkPhase < 1.0) blinkVal = 1 - (blinkPhase - 0.5) / 0.5;
              else {
                blinkPhase = blinkDouble ? 0 : -1;
                blinkDouble = false;
                nextBlink = 2.4 + Math.random() * 3.0;
              }
            }
            em.setValue(VRMExpressionPresetName.Blink, winkVal > 0.15 ? 0 : blinkVal);
          }

          // Non-destructive outward shoulder spread so hands don't cross/clip during Clap/Think
          const lArm = vrm.humanoid?.getNormalizedBoneNode("leftUpperArm");
          const rArm = vrm.humanoid?.getNormalizedBoneNode("rightUpperArm");
          const applySpread = cur.armSpread > 0.002 && lArm && rArm;
          if (applySpread) {
            savedLQ.copy(lArm.quaternion);
            savedRQ.copy(rArm.quaternion);
            qSpreadL.setFromAxisAngle(upAxis, cur.armSpread);
            qSpreadR.setFromAxisAngle(upAxis, -cur.armSpread);
            lArm.quaternion.premultiply(qSpreadL);
            rArm.quaternion.premultiply(qSpreadR);
          }

          // Lift head UP during Thinking (04) — POSITIVE X lifts face out of floor bow!
          const headBone = vrm.humanoid?.getNormalizedBoneNode("head");
          const wantLift = intro.clip === "Thinking" ? 0.38 : 0;
          curHeadLift.val += (wantLift - curHeadLift.val) * (1 - Math.exp(-dt * 5.2));
          const applyLift = headBone && Math.abs(curHeadLift.val) > 0.004;
          if (applyLift) {
            savedHeadQ.copy(headBone.quaternion);
            qHeadLift.setFromAxisAngle(xAxis, curHeadLift.val);
            headBone.quaternion.premultiply(qHeadLift);
          }

          vrm.update(dt);

          if (applyLift) {
            headBone.quaternion.copy(savedHeadQ);
          }

          if (applySpread) {
            lArm.quaternion.copy(savedLQ);
            rArm.quaternion.copy(savedRQ);
          }

          // Softly follow head so Jump & swaying poses stay cleanly framed right-of-center
          const headNode = vrm.humanoid?.getNormalizedBoneNode("head");
          if (headNode) {
            headNode.getWorldPosition(headWorld);
            const focusY = headWorld.y - heightWorld * 0.05;
            const track = 1 - Math.exp(-dt * (intro.clip === "Jump" ? 6.5 : 3.8));
            cur.camX += (headWorld.x * 0.45 - 0.14 - cur.camX) * track;
            cur.camY += (Math.max(baseHeadY - 0.14, focusY) - cur.camY) * track;
          }
        }

        haloGroup.position.set(cur.camX + 0.14, baseHeadY - 0.02, -0.45);
        camera.position.set(cur.camX, cur.camY + 0.04, cur.camZ);
        camera.lookAt(cur.camX + 0.06, cur.camY, 0);

        renderer.render(scene, camera);
      };
      animate();

      let inView = true;
      const syncRun = () => {
        const shouldRun = !document.hidden && inView;
        if (shouldRun && !running) {
          running = true;
          lastTime = performance.now();
          animate();
        } else if (!shouldRun && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      };
      const onVis = syncRun;
      document.addEventListener("visibilitychange", onVis);

      // Pause CLIO WebGL completely whenever #projects is off-screen
      // Pause WebGL the moment #projects leaves view (0px margin so #hobbies never runs CLIO)
      const pauseIo = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          syncRun();
        },
        { rootMargin: "0px", threshold: 0.05 }
      );
      pauseIo.observe(host);

      cleanupScene = () => {
        running = false;
        cancelAnimationFrame(raf);
        pauseIo.disconnect();
        window.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVis);
        ringA.geometry.dispose();
        ringAMat.dispose();
        ringB.geometry.dispose();
        ringBMat.dispose();
        if (vrm) VRMUtils.deepDispose(vrm.scene);
        renderer.dispose();
        if (host.contains(renderer.domElement)) {
          host.removeChild(renderer.domElement);
        }
      };
    };

    // Only boot CLIO once #projects is genuinely on screen (never while viewing #hobbies!),
    // and defer slightly past the 540ms chapter cut so WebGL shader compile never stalls scroll.
    let bootTimer = 0;
    const scheduleBoot = () => {
      if (started || disposed || bootTimer) return;
      bootTimer = window.setTimeout(() => {
        bootTimer = 0;
        if (!disposed) boot();
      }, 560);
    };
    const cancelBoot = () => {
      if (bootTimer) {
        window.clearTimeout(bootTimer);
        bootTimer = 0;
      }
    };

    const rect = host.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.95 && rect.bottom > window.innerHeight * 0.05;
    // Download .vrm + .vrma silently in the background while user is on #hobbies (zero WebGL stall)
    const prefetchIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          prefetchClioAssets();
          prefetchIo.disconnect();
        }
      },
      { rootMargin: "110% 0px" }
    );
    prefetchIo.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          scheduleBoot();
        } else if (!started) {
          cancelBoot();
        }
        if (started) io.disconnect();
      },
      { rootMargin: "0px", threshold: 0.05 }
    );
    if (alreadyVisible) {
      prefetchClioAssets();
      scheduleBoot();
    }
    io.observe(host);

    return () => {
      disposed = true;
      cancelBoot();
      prefetchIo.disconnect();
      io.disconnect();
      cleanupScene?.();
    };
  }, [isMobile]);

  if (isMobile) return null;

  const current = INTROS[activeIdx];
  const showSpeech = status === "ready" || status === "error";

  return (
    <div className="vtuber-stage" aria-hidden="true">
      <div ref={hostRef} className="vtuber-canvas-host" />

      {status === "loading" && (
        <span className="vtuber-pill">LOADING CLIO 3D…</span>
      )}

      {showSpeech && (
        <div className="vtuber-speech" key={current.code}>
          <div className="vtuber-speech__top">
            <span className="vtuber-speech__name">
              <span className="vtuber-speech__dot" />
              CLIO // GUIDE
            </span>
            <span className="vtuber-eq" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="vtuber-speech__step">
              {current.code} / 0{INTROS.length - 1}
            </span>
          </div>

          <div className="vtuber-route" aria-hidden="true">
            {INTROS.map((s, idx) => (
              <span
                key={s.code}
                className={`vtuber-route__pip ${idx === activeIdx ? "is-now" : idx < activeIdx ? "is-done" : ""}`}
              />
            ))}
          </div>

          {current.thumb && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.thumb} alt={`${current.title} preview`} className="vtuber-speech__thumb" />
          )}

          <p className="vtuber-speech__title">{current.title}</p>
          <p className="vtuber-speech__text">{current.line}</p>
        </div>
      )}
    </div>
  );
}
