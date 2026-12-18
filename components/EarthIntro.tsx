"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const INTRO_DURATION = 3400;
const FADE_DURATION = 550;
const INTRO_SESSION_KEY = "cyberuday-intro-seen";
const TYPE_LINES = [
  "Initializing portfolio...",
  "Connecting to secure network...",
  "Welcome to Uday Payghon's Portfolio",
  "Let's begin with @cyberuday",
];

type NavigatorWithMemory = Navigator & {
  deviceMemory?: number;
};

function isMobileUserAgent(userAgent: string) {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    userAgent,
  );
}

function shouldSkipIntro() {
  if (typeof window === "undefined") {
    return true;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const compactViewport = window.matchMedia("(max-width: 767px)").matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const touchOnly = window.matchMedia("(hover: none)").matches;
  const nav = navigator as NavigatorWithMemory;
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
  const lowCpu =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 2;
  const mobileUserAgent = isMobileUserAgent(navigator.userAgent);
  const touchPoints = navigator.maxTouchPoints > 0;

  return (
    prefersReducedMotion ||
    compactViewport ||
    coarsePointer ||
    touchOnly ||
    touchPoints ||
    mobileUserAgent ||
    lowMemory ||
    lowCpu
  );
}

export function EarthIntro() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [typedLines, setTypedLines] = useState<string[]>(() =>
    TYPE_LINES.map(() => ""),
  );

  useEffect(() => {
    if (shouldSkipIntro()) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // sessionStorage may be blocked in strict privacy modes
    }

    const startTimer = window.setTimeout(() => {
      setIsVisible(true);
      document.body.classList.add("earth-intro-active");
    }, 0);

    const closeTimer = window.setTimeout(() => {
      setIsClosing(true);
      document.body.classList.remove("earth-intro-active");
      document.body.classList.add("earth-intro-complete");
    }, INTRO_DURATION);

    const removeTimer = window.setTimeout(() => {
      setIsVisible(false);
      document.body.classList.remove("earth-intro-complete");
    }, INTRO_DURATION + FADE_DURATION);

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(startTimer);
      document.body.classList.remove("earth-intro-active", "earth-intro-complete");
    };
  }, []);

  const skipIntro = () => {
    setIsClosing(true);
    document.body.classList.remove("earth-intro-active");
    document.body.classList.add("earth-intro-complete");
    window.setTimeout(() => {
      setIsVisible(false);
      document.body.classList.remove("earth-intro-complete");
    }, 250);
  };

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        skipIntro();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    let disposed = false;
    let animationFrame = 0;
    let lastFrame = 0;
    let group: import("three").Group | undefined;
    let renderer: import("three").WebGLRenderer | undefined;
    let scene: import("three").Scene | undefined;
    let camera: import("three").PerspectiveCamera | undefined;
    const geometries = new Set<import("three").BufferGeometry>();
    const materials = new Set<import("three").Material>();
    let resizeObserver: ResizeObserver | undefined;
    const frameInterval = 1000 / 30;

    const cleanup = () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();

      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());

      renderer?.dispose();
      renderer?.forceContextLoss();
    };

    import("three").then((THREE) => {
      const canvas = canvasRef.current;
      if (!canvas || disposed) {
        return;
      }

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.z = 4.8;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));

      group = new THREE.Group();
      scene.add(group);

      const globeGeometry = new THREE.IcosahedronGeometry(1.45, 2);
      const globeMaterial = new THREE.MeshBasicMaterial({
        color: 0x20e8ff,
        wireframe: true,
        transparent: true,
        opacity: 0.82,
      });
      geometries.add(globeGeometry);
      materials.add(globeMaterial);
      const globe = new THREE.Mesh(globeGeometry, globeMaterial);
      group.add(globe);

      const auraGeometry = new THREE.IcosahedronGeometry(1.55, 1);
      const auraMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ff9f,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      });
      geometries.add(auraGeometry);
      materials.add(auraMaterial);
      const aura = new THREE.Mesh(auraGeometry, auraMaterial);
      group.add(aura);

      const ringMaterial = new THREE.LineBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.42,
      });
      materials.add(ringMaterial);

      for (let index = 0; index < 3; index += 1) {
        const ringGeometry = new THREE.BufferGeometry().setFromPoints(
          new THREE.EllipseCurve(0, 0, 1.78, 1.78, 0, Math.PI * 2).getPoints(96),
        );
        geometries.add(ringGeometry);
        const ring = new THREE.Line(
          ringGeometry,
          ringMaterial,
        );
        ring.rotation.x = Math.PI / 2;
        ring.rotation.y = (index * Math.PI) / 3.5;
        ring.scale.setScalar(1 - index * 0.08);
        group.add(ring);
      }

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent || !renderer || !camera) {
          return;
        }

        const { width, height } = parent.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      };

      resizeObserver = new ResizeObserver(resize);
      if (canvas.parentElement) {
        resizeObserver.observe(canvas.parentElement);
      }
      resize();

      const render = (time: number) => {
        if (disposed || !renderer || !scene || !camera || !group) {
          return;
        }

        animationFrame = window.requestAnimationFrame(render);

        if (document.hidden || time - lastFrame < frameInterval) {
          return;
        }

        lastFrame = time;
        group.rotation.y += 0.0075;
        group.rotation.x = Math.sin(time * 0.00045) * 0.08;
        group.rotation.z = Math.cos(time * 0.0003) * 0.035;
        renderer.render(scene, camera);
      };

      animationFrame = window.requestAnimationFrame(render);
    });

    return cleanup;
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    let lineIndex = 0;
    let charIndex = 0;
    let timeoutId = 0;

    const typeNext = () => {
      const line = TYPE_LINES[lineIndex];

      if (!line) {
        return;
      }

      setTypedLines((previous) => {
        const next = [...previous];
        next[lineIndex] = line.slice(0, charIndex + 1);
        return next;
      });

      charIndex += 1;

      if (charIndex < line.length) {
        timeoutId = window.setTimeout(typeNext, lineIndex === 2 ? 24 : 19);
        return;
      }

      lineIndex += 1;
      charIndex = 0;
      timeoutId = window.setTimeout(typeNext, lineIndex === 2 ? 140 : 180);
    };

    timeoutId = window.setTimeout(typeNext, 260);

    return () => window.clearTimeout(timeoutId);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          role="dialog"
          aria-label="Portfolio intro animation"
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-black text-white"
          initial={{ opacity: 1 }}
          animate={{
            opacity: isClosing ? 0 : 1,
            filter: isClosing ? "blur(10px)" : "blur(0px)",
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_DURATION / 1000, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16),transparent_34%),linear-gradient(180deg,rgba(0,0,0,0.2),rgba(0,0,0,0.94))]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(34,211,238,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,159,0.1)_1px,transparent_1px)] [background-size:48px_48px]" />
          <motion.div
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent"
            initial={{ y: "-42vh" }}
            animate={{ y: "46vh" }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          />

          <div className="relative grid w-full max-w-3xl place-items-center px-6">
            <motion.div
              className="relative h-64 w-64 sm:h-80 sm:w-80"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <canvas
                ref={canvasRef}
                className="h-full w-full opacity-90 [filter:drop-shadow(0_0_32px_rgba(34,211,238,0.55))]"
              />
              <div className="pointer-events-none absolute inset-8 rounded-full border border-emerald-300/20 shadow-[0_0_60px_rgba(0,255,159,0.18)]" />
            </motion.div>

            <motion.div
              className="mt-2 w-full max-w-xl rounded-lg border border-cyan-300/20 bg-slate-950/58 p-5 font-mono text-sm text-cyan-50 shadow-[0_0_44px_rgba(34,211,238,0.14)] backdrop-blur"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.22, ease: "easeOut" }}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
                  <span className="ml-2 text-[10px] uppercase tracking-[0.34em] text-cyan-200/60">
                    secure boot
                  </span>
                </div>
                <button
                  type="button"
                  onClick={skipIntro}
                  className="pointer-events-auto rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/65 transition hover:border-cyan-300/50 hover:text-cyan-200"
                >
                  Skip &rarr;
                </button>
              </div>

              <div className="space-y-2">
                {typedLines.map((line, index) => (
                  <p
                    className="earth-intro-glitch min-h-5 text-cyan-100/90"
                    data-text={line}
                    key={TYPE_LINES[index]}
                  >
                    <span className="text-emerald-300/80">uday@portfolio:~$ </span>
                    {line}
                    {index === typedLines.findLastIndex(Boolean) ? (
                      <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.7)] animate-pulse" />
                    ) : null}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
