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

type ClipName =
  | "Walk"
  | "Jog"
  | "Idle"
  | "Clapping"
  | "Thinking"
  | "LookAround"
  | "Goodbye"
  | "Jump"
  | "Blush"
  | "Surprised"
  | "Yes";

interface StagePose {
  id: string;
  idleClip: ClipName;
  tag: string;
  accent: string;
  /** Fraction of viewport width (-0.5 = left edge, +0.5 = right edge) */
  screenX: number;
  /** Rivu's full-body height as a fraction of viewport height (never cropped!) */
  bodyFrac: number;
  /** Facing angle relative to camera (+ = toward screen right, - = toward screen left) */
  faceYaw: number;
  opacity: number;
  /** Keep happy <= 0.28 and relaxed at 0 so Rivu's big round eyes stay cute. */
  happy: number;
  bubbleSide?: "top" | "right";
}

// Non-destructive X-axis head pitch lift:
// VERIFIED visually in Chrome — POSITIVE X lifts face/eyes UP out of chibi bangs!
const HEAD_LIFT: Partial<Record<ClipName, number>> = {
  Walk: 0.42,
  Jog: 0.36,
  Thinking: 0.46,
  LookAround: 0.28,
};

const CLIP_FILES: Record<ClipName, string> = {
  Walk: "/animations/Walk_Loop.vrma",
  Jog: "/animations/Jog_Fwd_Loop.vrma",
  Idle: "/animations/Idle_Loop.vrma",
  Clapping: "/animations/Clapping.vrma",
  Thinking: "/animations/Thinking.vrma",
  LookAround: "/animations/LookAround.vrma",
  Goodbye: "/animations/Goodbye.vrma",
  Jump: "/animations/Jump.vrma",
  Blush: "/animations/Blush.vrma",
  Surprised: "/animations/Surprised.vrma",
  Yes: "/animations/Yes.vrma",
};

const STAGES: StagePose[] = [
  {
    id: "hero",
    idleClip: "Idle",
    tag: "STANDBY",
    accent: "#00f0ff",
    screenX: 0.62,
    bodyFrac: 0.3,
    faceYaw: -0.25,
    opacity: 0,
    happy: 0,
  },
  {
    id: "about",
    idleClip: "Goodbye",
    tag: "HEY // RIVU",
    accent: "#00f0ff",
    // Tucked below DOSSIER 01 HUD and clear right of bio & 437 stat card
    screenX: 0.37,
    bodyFrac: 0.25,
    faceYaw: -0.14,
    opacity: 1,
    happy: 0.24,
    bubbleSide: "top",
  },
  {
    id: "skills",
    idleClip: "Thinking",
    tag: "STACK",
    accent: "#d8ff2a",
    // Walks RIGHT -> LEFT (+0.33 -> -0.39) along the bottom runway under skill cards
    screenX: 0.33,
    bodyFrac: 0.26,
    faceYaw: -0.06,
    opacity: 1,
    happy: 0.16,
    bubbleSide: "top",
  },
  {
    id: "projects",
    idleClip: "LookAround",
    tag: "CURIOUS!",
    accent: "#00f0ff",
    // Open center-right floor gap between project card (NEXT) and CLIO — zero text overlap!
    screenX: 0.08,
    bodyFrac: 0.25,
    faceYaw: 0.16,
    opacity: 1,
    happy: 0.18,
    bubbleSide: "right",
  },
  {
    id: "education",
    idleClip: "Idle",
    tag: "ARCHIVE",
    accent: "#0d9488",
    screenX: 0.36,
    bodyFrac: 0.26,
    faceYaw: -0.12,
    opacity: 1,
    happy: 0.18,
    bubbleSide: "top",
  },
  {
    id: "contact",
    idleClip: "Goodbye",
    tag: "LET'S CHAT!",
    accent: "#ff2a6d",
    // Open area right below WhatsApp & social row; bubble on right stays clear of Instagram!
    screenX: 0.3,
    bodyFrac: 0.26,
    faceYaw: -0.08,
    opacity: 1,
    happy: 0.26,
    bubbleSide: "right",
  },
];

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Shortest-angle interpolation so Rivu turns smoothly without spinning 360° */
const lerpAngle = (a: number, b: number, t: number) => {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
};

/**
 * RivuCompanion — Uncropped, full-body 3D chibi avatar walking directly across
 * a full-viewport transparent stage (no box, no frame, no waist crop!):
 * - Scrolls between pages using real CC0 Walk_Loop / Jog_Fwd_Loop motions,
 *   turning naturally in his walking direction with a ground contact shadow.
 * - On `#skills`, he literally walks RIGHT -> LEFT (or back!) underneath the
 *   horizontal skill cards synced 1:1 to `--p`, reacting to hovered chips.
 * - On `#projects`, he stands full-body on the far left curiously watching CLIO.
 * - Reacts live to portrait/stats, certs, timeline, project buttons, and contact wizard.
 * - Clicking directly on Rivu (without blocking page links) triggers Jump/Blush/Yes.
 */
export default function RivuCompanion() {
  const hostRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [tag, setTag] = useState("HEY // I'M RIVU");

  useEffect(() => {
    const host = hostRef.current;
    const bubble = bubbleRef.current;
    if (!host || !bubble) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanupScene: (() => void) | null = null;

    const bootTimer = window.setTimeout(() => {
      if (disposed) return;

      let vw = Math.max(host.clientWidth, window.innerWidth);
      let vh = Math.max(host.clientHeight, window.innerHeight);

      const scene = new THREE.Scene();
      const fov = 28;
      const camera = new THREE.PerspectiveCamera(fov, vw / Math.max(vh, 1), 0.1, 40);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
      renderer.setSize(vw, vh);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.92;
      host.appendChild(renderer.domElement);

      // Warm-neutral face-forward studio lighting so hair, face & black jacket stay clear on every page
      scene.add(new THREE.HemisphereLight(0xfff5e8, 0x3a3f52, 0.78));
      const key = new THREE.DirectionalLight(0xfff0dc, 1.05);
      key.position.set(1.2, 2.2, 3.6);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xdfe8f5, 0.55);
      rim.position.set(-2.6, 1.8, -1.5);
      scene.add(rim);

      const rimBack = new THREE.DirectionalLight(0x6b7694, 0.65);
      rimBack.position.set(2.2, 1.6, -2.0);
      scene.add(rimBack);

      // Ground contact glow/shadow disc visible on BOTH dark obsidian & light paper bands
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = 128;
      shadowCanvas.height = 128;
      const sctx = shadowCanvas.getContext("2d");
      if (sctx) {
        const g = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
        g.addColorStop(0, "rgba(180, 220, 255, 0.34)");
        g.addColorStop(0.5, "rgba(0, 240, 255, 0.14)");
        g.addColorStop(1, "rgba(0, 240, 255, 0)");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 128, 128);
      }
      const shadowTex = new THREE.CanvasTexture(shadowCanvas);
      const shadowGeo = new THREE.CircleGeometry(0.42, 32);
      shadowGeo.rotateX(-Math.PI / 2);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.y = 0.004;
      scene.add(shadowMesh);

      // Cursor target for VRM eye lookAt
      const lookTarget = new THREE.Object3D();
      lookTarget.position.set(0, 0.9, 3.0);
      scene.add(lookTarget);

      let vrm: VRM | null = null;
      let baseYaw = 0;
      let mixer: THREE.AnimationMixer | null = null;
      let activeAction: THREE.AnimationAction | null = null;
      let activeClip: ClipName | null = null;
      let worldHeight = 1.2;
      let baseHeadY = 0.92;
      let oneShotTimer = 0;
      let oneShotClip: ClipName | null = null;
      let tapCount = 0;
      let winkTimer = 0;
      let lastHoverAt = 0;
      let prevStageId = "";

      const actions = new Map<ClipName, THREE.AnimationAction>();
      const skillsStageEl = document.getElementById("skills");

      const fadeTo = (name: ClipName, loopOnce = false, fade = 0.28) => {
        const next = actions.get(name);
        if (!next || name === activeClip) return;
        next.reset();
        next.setLoop(loopOnce ? THREE.LoopOnce : THREE.LoopRepeat, loopOnce ? 1 : Infinity);
        next.clampWhenFinished = loopOnce;
        next.fadeIn(fade);
        next.play();
        if (activeAction) activeAction.fadeOut(fade);
        activeAction = next;
        activeClip = name;
      };

      const react = (clip: ClipName, label: string, duration = 2.2, wink = false) => {
        setTag(label);
        if (!mixer || !actions.has(clip)) return;
        oneShotClip = clip;
        oneShotTimer = duration;
        if (wink) winkTimer = 0.7;
        fadeTo(clip, true, 0.22);
      };

      // Cache section tops on boot & resize so rAF never triggers layout thrash
      const sectionEls = STAGES.map((s) => document.getElementById(s.id));
      let sectionTops: number[] = [];
      const measureTops = () => {
        sectionTops = sectionEls.map((el) =>
          el ? el.getBoundingClientRect().top + window.scrollY : Infinity
        );
      };
      measureTops();

      const detectStage = () => {
        const midY = window.scrollY + vh * 0.45;
        let activeIdx = 0;
        for (let i = 0; i < sectionTops.length; i++) {
          if (midY >= sectionTops[i]) activeIdx = i;
        }
        return STAGES[activeIdx];
      };

      // Track Rivu's projected screen-space box so direct clicks on him work
      // without blocking ANY link, button, or form input on the page!
      const screenBounds = { minX: 0, maxX: 0, minY: 0, maxY: 0, visible: false };

      const onPointerOver = (e: PointerEvent) => {
        const now = performance.now();
        if (now - lastHoverAt < 900) return;
        const el = e.target as HTMLElement | null;
        if (!el) return;

        const chip = el.closest(".arsenal-chip");
        if (chip) {
          lastHoverAt = now;
          const name = (chip.textContent ?? "SKILL").trim().toUpperCase().slice(0, 14);
          react("Jump", `NICE // ${name}`, 1.7, true);
          return;
        }
        if (el.closest(".dossier-portrait")) {
          lastHoverAt = now;
          react("Blush", "HEY, THAT'S RIVU!", 2.0);
          return;
        }
        if (el.closest(".telemetry-card")) {
          lastHoverAt = now;
          react("Yes", "COOL STAT!", 1.8);
          return;
        }
        if (el.closest(".mission-step-btn")) {
          lastHoverAt = now;
          react("Surprised", "OOH! CHECK THIS!", 1.9, true);
          return;
        }
        if (el.closest(".mission-single-card")) {
          lastHoverAt = now;
          react("LookAround", "SO CURIOUS…", 1.9);
          return;
        }
        if (el.closest(".cert-card")) {
          lastHoverAt = now;
          react("Yes", "VERIFIED!", 1.8);
          return;
        }
        if (el.closest(".spine-item")) {
          lastHoverAt = now;
          react("Yes", "NICE LOG!", 1.8);
        }
      };

      const onFocusIn = (e: FocusEvent) => {
        const el = e.target as HTMLElement | null;
        if (!el) return;
        if (el.id === "ask-name") react("Yes", "WHO'S ASKING?", 2.0);
        else if (el.id === "ask-email") react("Thinking", "GOT YOUR EMAIL?", 2.1);
        else if (el.id === "ask-question") react("Blush", "LISTENING…", 2.2);
      };

      const onClickDoc = (e: MouseEvent) => {
        const el = e.target as HTMLElement | null;
        if (!el) return;
        if (el.closest("#btn-send")) {
          react("Jump", "SENT! WOOHOO!", 2.2, true);
          return;
        }
        if (el.closest(".social-hero")) {
          react("Jump", "SAY HI!", 1.9, true);
          return;
        }
        if (el.closest("a, button, input, textarea, select, label, form")) return;
        if (
          screenBounds.visible &&
          e.clientX >= screenBounds.minX &&
          e.clientX <= screenBounds.maxX &&
          e.clientY >= screenBounds.minY &&
          e.clientY <= screenBounds.maxY
        ) {
          tapCount += 1;
          const picks: ClipName[] = ["Jump", "Blush", "Yes"];
          const labels = ["WOOHOO!", "OH! HI~", "LET'S GO!"];
          const p = tapCount % picks.length;
          react(picks[p], labels[p], 2.1, p === 0);
        }
      };

      document.addEventListener("pointerover", onPointerOver, { passive: true });
      document.addEventListener("focusin", onFocusIn, { passive: true });
      document.addEventListener("click", onClickDoc, { passive: true });

      const loader = new GLTFLoader();
      loader.register((parser) => new VRMLoaderPlugin(parser));
      loader.register((parser) => new VRMAnimationLoaderPlugin(parser));

      loader.load(
        "/rivu.vrm",
        (gltf) => {
          if (disposed) return;
          const loaded = gltf.userData.vrm as VRM | undefined;
          if (!loaded) return;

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

          // Measure exact rest bounding box so feet sit cleanly on y = 0 (never clipped!)
          loaded.scene.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(loaded.scene);
          loaded.scene.position.y -= box.min.y;
          worldHeight = Math.max(box.max.y - box.min.y, 0.6);

          const headNode = loaded.humanoid?.getNormalizedBoneNode("head");
          if (headNode) {
            const hp = new THREE.Vector3();
            headNode.getWorldPosition(hp);
            baseHeadY = hp.y;
          } else {
            baseHeadY = worldHeight * 0.78;
          }

          scene.add(loaded.scene);
          vrm = loaded;
          mixer = new THREE.AnimationMixer(loaded.scene);

          // Stage 1: load core section clips first so Rivu responds fast with low bandwidth spike
          const coreClips: ClipName[] = ["Walk", "Goodbye", "Thinking", "LookAround", "Idle", "Yes"];
          const bonusClips: ClipName[] = ["Jump", "Blush", "Surprised", "Clapping", "Jog"];
          const loadBatch = (names: ClipName[]) =>
            Promise.allSettled(names.map((n) => loader.loadAsync(CLIP_FILES[n]))).then((results) => {
              if (disposed || !vrm || !mixer) return;
              results.forEach((res, idx) => {
                if (res.status !== "fulfilled") return;
                const vrmAnims = res.value.userData.vrmAnimations as VRMAnimation[] | undefined;
                if (!vrmAnims?.length) return;
                const clip = createVRMAnimationClip(vrmAnims[0], vrm!);
                actions.set(names[idx], mixer!.clipAction(clip));
              });
            });

          loadBatch(coreClips).then(() => {
            if (disposed || !vrm || !mixer) return;
            const stage = detectStage();
            if (actions.has(stage.idleClip)) fadeTo(stage.idleClip, false, 0.3);
            else if (actions.has("Idle")) fadeTo("Idle", false, 0.3);
            void loadBatch(bonusClips);
          });
        },
        undefined,
        () => {}
      );

      let mouseX = 0;
      let mouseY = 0;
      const onMouse = (e: MouseEvent) => {
        mouseX = (e.clientX / Math.max(vw, 1)) * 2 - 1;
        mouseY = (e.clientY / Math.max(vh, 1)) * 2 - 1;
      };
      window.addEventListener("mousemove", onMouse, { passive: true });

      const onResize = () => {
        vw = Math.max(host.clientWidth, 1);
        vh = Math.max(host.clientHeight, 1);
        camera.aspect = vw / vh;
        camera.updateProjectionMatrix();
        renderer.setSize(vw, vh);
        measureTops();
      };
      window.addEventListener("resize", onResize, { passive: true });

      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(fov / 2));
      const cur = {
        x: 2.2,
        yaw: -0.14,
        bodyFrac: 0.3,
        opacity: 0,
        happy: 0,
        camZ: 6.5,
        headLift: 0,
        bubbleX: -9999,
        bubbleY: -9999,
      };
      const xAxis = new THREE.Vector3(1, 0, 0);
      const qLift = new THREE.Quaternion();
      const savedHeadQ = new THREE.Quaternion();
      const headProj = new THREE.Vector3();
      const footProj = new THREE.Vector3();

      let running = true;
      let raf = 0;
      let nextBlink = 2.2;
      let blinkPhase = -1;
      let blinkDouble = false;
      let lastTag = "";
      let lastAccent = "";
      let walkHold = 0;
      let lastTime = performance.now();

      const animate = () => {
        if (!running || disposed) return;
        raf = requestAnimationFrame(animate);

        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const stage = detectStage();
        const k = 1 - Math.exp(-dt * 4.2);

        if (stage.id !== prevStageId) {
          prevStageId = stage.id;
          if (stage.id === "about" && !oneShotClip) winkTimer = 0.72;
        }
        if (stage.accent !== lastAccent) {
          lastAccent = stage.accent;
          bubble.style.setProperty("--rivu-accent", stage.accent);
        }

        // Compute target viewport horizontal position:
        // On #skills, Rivu walks RIGHT -> LEFT synced 1:1 with the horizontal cards
        let targetScreenX = stage.screenX;
        if (stage.id === "skills" && skillsStageEl) {
          const rawP = parseFloat(skillsStageEl.style.getPropertyValue("--p"));
          const sp = Number.isFinite(rawP) ? clamp(rawP, 0, 1) : 0;
          targetScreenX = lerp(0.33, -0.39, sp);
        }

        // Uncropped full-body camera frustum math (feet sit cleanly 3% above bottom edge)
        cur.bodyFrac += (stage.bodyFrac - cur.bodyFrac) * k;
        const visH = worldHeight / Math.max(cur.bodyFrac, 0.2);
        const wantCamZ = visH / (2 * tanHalfFov);
        cur.camZ += (wantCamZ - cur.camZ) * k;
        const actualVisH = 2 * cur.camZ * tanHalfFov;
        const actualVisW = actualVisH * (vw / Math.max(vh, 1));
        const targetX = targetScreenX * actualVisW;

        camera.position.set(0, actualVisH * 0.47, cur.camZ);
        camera.lookAt(0, actualVisH * 0.47, 0);

        const prevX = cur.x;
        // Tight tracking keeps Rivu locked smoothly with the scroll (no lagging sprint snaps!)
        cur.x += (targetX - cur.x) * (1 - Math.exp(-dt * 12.0));
        const velX = (cur.x - prevX) / Math.max(dt, 0.008);
        const speed = Math.abs(velX);

        // Smooth opacity & hide completely on #hero
        cur.opacity += (stage.opacity - cur.opacity) * k;
        host.style.opacity = cur.opacity.toFixed(3);
        host.style.visibility = cur.opacity < 0.02 ? "hidden" : "visible";
        if (cur.opacity < 0.02) {
          bubble.style.opacity = "0";
          screenBounds.visible = false;
          return;
        }

        // Smooth walk-vs-idle state machine with hysteresis so gait never flickers
        if (oneShotTimer > 0) {
          oneShotTimer = Math.max(0, oneShotTimer - dt);
          if (oneShotTimer === 0) {
            oneShotClip = null;
            lastTag = stage.tag;
            setTag(stage.tag);
          }
        }

        if (speed > 0.16 && !oneShotClip) walkHold = 0.22;
        else walkHold = Math.max(0, walkHold - dt);

        const isWalking = walkHold > 0 && !oneShotClip;
        // Always use upright Walk_Loop instead of hunched Jog_Fwd_Loop sprint
        const wantClip: ClipName = oneShotClip
          ? oneShotClip
          : isWalking
            ? "Walk"
            : stage.idleClip;

        if (actions.has(wantClip) && wantClip !== activeClip && !oneShotClip) {
          fadeTo(wantClip, false, isWalking ? 0.22 : 0.38);
        }

        if (!oneShotClip && !isWalking && stage.tag !== lastTag) {
          lastTag = stage.tag;
          setTag(stage.tag);
        } else if (isWalking && lastTag !== "WALKING" && stage.id === "skills") {
          lastTag = "WALKING";
          setTag("WALKING");
        }

        // Face walking direction while moving, then turn smoothly toward viewer when stopped!
        const walkYaw = velX >= 0 ? Math.PI * 0.42 : -Math.PI * 0.42;
        const targetYaw = isWalking ? walkYaw : stage.faceYaw + mouseX * 0.08;
        cur.yaw = lerpAngle(cur.yaw, targetYaw, 1 - Math.exp(-dt * (isWalking ? 8.5 : 4.2)));

        cur.happy += ((oneShotClip === "Jump" ? 0.28 : stage.happy) - cur.happy) * k;

        if (mixer) {
          // Tie walk stride playback speed softly to real ground movement speed
          if (activeAction) {
            activeAction.timeScale = isWalking ? clamp(speed * 0.95, 0.85, 1.8) : 1.0;
          }
          mixer.update(dt);
        }

        if (vrm) {
          vrm.scene.position.x = cur.x;
          vrm.scene.rotation.y = baseYaw + cur.yaw;

          lookTarget.position.set(
            cur.x + mouseX * 1.4,
            baseHeadY - mouseY * 0.55,
            cur.camZ
          );

          // Blink + arrival/tap wink
          let winkVal = 0;
          if (winkTimer > 0) {
            winkTimer = Math.max(0, winkTimer - dt);
            winkVal = Math.sin((1 - winkTimer / 0.7) * Math.PI);
          }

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

          const em = vrm.expressionManager;
          if (em) {
            em.setValue(VRMExpressionPresetName.Happy, cur.happy);
            em.setValue(VRMExpressionPresetName.BlinkLeft, winkVal);
            em.setValue(VRMExpressionPresetName.Blink, winkVal > 0.15 ? 0 : blinkVal);
          }

          // Non-destructive upright head lift so chibi bangs don't cover eyes during Walk/Think
          const headBone = vrm.humanoid?.getNormalizedBoneNode("head");
          const wantLift = HEAD_LIFT[wantClip] ?? 0;
          cur.headLift += (wantLift - cur.headLift) * (1 - Math.exp(-dt * 6));
          const applyLift = headBone && Math.abs(cur.headLift) > 0.004;
          if (applyLift) {
            savedHeadQ.copy(headBone.quaternion);
            qLift.setFromAxisAngle(xAxis, cur.headLift);
            headBone.quaternion.premultiply(qLift);
          }

          vrm.update(dt);

          if (applyLift) {
            headBone.quaternion.copy(savedHeadQ);
          }

          // Sync ground contact glow/shadow directly under hips (darker look on light #education)
          const hipsNode = vrm.humanoid?.getNormalizedBoneNode("hips");
          const headNode = vrm.humanoid?.getNormalizedBoneNode("head");
          let lift = 0;
          if (hipsNode) {
            hipsNode.getWorldPosition(footProj);
            lift = Math.max(0, footProj.y - worldHeight * 0.42);
            shadowMesh.position.x = footProj.x;
          } else {
            shadowMesh.position.x = cur.x;
          }
          const shScale = clamp(1 - lift * 0.9, 0.45, 1.05);
          shadowMesh.scale.set(shScale, 1, shScale * 0.72);
          shadowMat.color.setHex(stage.id === "education" ? 0x111827 : 0xffffff);
          shadowMat.opacity = clamp(0.85 - lift * 0.85, 0.25, 0.85);

          // Smoothed 2D projection keeps floating speech tag steady & clear of text/HUD
          if (headNode) {
            headNode.getWorldPosition(headProj);
            const topY = headProj.y + worldHeight * 0.24;
            headProj.set(headProj.x, topY, 0).project(camera);
            const rawSx = (headProj.x * 0.5 + 0.5) * vw;
            const rawSy = (-headProj.y * 0.5 + 0.5) * vh;
            const sideRight = stage.bubbleSide === "right";
            const goalX = clamp(sideRight ? rawSx + 86 : rawSx, 84, Math.max(84, vw - 140));
            const goalY = clamp(sideRight ? rawSy + 78 : rawSy - 6, 86, vh - 36);
            if (cur.bubbleX < -1000) {
              cur.bubbleX = goalX;
              cur.bubbleY = goalY;
            } else {
              const kb = 1 - Math.exp(-dt * 12.0);
              cur.bubbleX += (goalX - cur.bubbleX) * kb;
              cur.bubbleY += (goalY - cur.bubbleY) * kb;
            }
            bubble.style.opacity = cur.opacity.toFixed(3);
            bubble.style.transform = `translate3d(${cur.bubbleX.toFixed(1)}px, ${cur.bubbleY.toFixed(1)}px, 0) translate(-50%, -100%)`;

            // Update click hit box (head -> feet)
            const halfW = actualVisW > 0 ? (worldHeight * 0.24 * vw) / actualVisW : 60;
            const feetY = vh * 0.97;
            screenBounds.minX = rawSx - halfW;
            screenBounds.maxX = rawSx + halfW;
            screenBounds.minY = rawSy;
            screenBounds.maxY = feetY;
            screenBounds.visible = cur.opacity > 0.5;
          }
        }

        renderer.render(scene, camera);
      };
      animate();

      const onVis = () => {
        if (document.hidden) {
          running = false;
          cancelAnimationFrame(raf);
        } else {
          running = true;
          lastTime = performance.now();
          animate();
        }
      };
      document.addEventListener("visibilitychange", onVis);

      cleanupScene = () => {
        running = false;
        cancelAnimationFrame(raf);
        document.removeEventListener("pointerover", onPointerOver);
        document.removeEventListener("focusin", onFocusIn);
        document.removeEventListener("click", onClickDoc);
        window.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVis);
        shadowGeo.dispose();
        shadowMat.dispose();
        shadowTex.dispose();
        if (vrm) VRMUtils.deepDispose(vrm.scene);
        renderer.dispose();
        if (host.contains(renderer.domElement)) {
          host.removeChild(renderer.domElement);
        }
      };
    }, 500);

    return () => {
      disposed = true;
      window.clearTimeout(bootTimer);
      cleanupScene?.();
    };
  }, []);

  return (
    <>
      <div ref={hostRef} className="rivu-global rivu-canvas" aria-hidden="true" />
      <div ref={bubbleRef} className="rivu-bubble" aria-hidden="true">
        <span className="rivu-bubble__dot" />
        {tag}
      </div>
    </>
  );
}
