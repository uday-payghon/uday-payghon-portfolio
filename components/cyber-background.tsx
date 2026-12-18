"use client";

import { useEffect, useRef } from "react";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: "cyan" | "emerald";
};

function prefersCompactMode(width: number) {
  return (
    width < 768 ||
    window.matchMedia("(pointer: coarse), (hover: none)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let isCompact = false;
    let nodes: NodePoint[] = [];
    const pointer = { x: -9999, y: -9999, radius: 190 };

    const initNodes = () => {
      const targetCount = isCompact
        ? 26
        : Math.min(72, Math.max(38, Math.floor((width * height) / 24000)));
      const speedScale = isCompact ? 0.28 : 0.42;

      nodes = Array.from({ length: targetCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speedScale,
        vy: (Math.random() - 0.5) * speedScale,
        radius: 1.1 + Math.random() * 1.4,
        alpha: 0.28 + Math.random() * 0.42,
        hue: idx % 3 === 0 ? "emerald" : "cyan",
      }));
    };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      isCompact = prefersCompactMode(width);

      const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      initNodes();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      if (!isCompact && pointer.x > 0 && pointer.y > 0) {
        const glow = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          pointer.radius * 1.45,
        );
        glow.addColorStop(0, "rgba(34, 211, 238, 0.09)");
        glow.addColorStop(0.5, "rgba(16, 185, 129, 0.04)");
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = glow;
        context.beginPath();
        context.arc(pointer.x, pointer.y, pointer.radius * 1.45, 0, Math.PI * 2);
        context.fill();
      }

      const maxDistance = isCompact ? 110 : 145;

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];

        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0) node.x = width;
          if (node.x > width) node.x = 0;
          if (node.y < 0) node.y = height;
          if (node.y > height) node.y = 0;
        }

        const dxPointer = pointer.x - node.x;
        const dyPointer = pointer.y - node.y;
        const distPointer = Math.hypot(dxPointer, dyPointer);
        const boost =
          !isCompact && distPointer < pointer.radius
            ? ((pointer.radius - distPointer) / pointer.radius) * 0.42
            : 0;

        const fillAlpha = Math.min(0.95, node.alpha + boost);
        context.fillStyle =
          node.hue === "emerald"
            ? `rgba(110, 231, 183, ${fillAlpha})`
            : `rgba(34, 211, 238, ${fillAlpha})`;

        context.beginPath();
        context.arc(
          node.x,
          node.y,
          node.radius + boost * 1.1,
          0,
          Math.PI * 2,
        );
        context.fill();
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const strength = 1 - dist / maxDistance;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.strokeStyle =
              a.hue === "emerald" && b.hue === "emerald"
                ? `rgba(110, 231, 183, ${0.14 * strength})`
                : `rgba(34, 211, 238, ${0.13 * strength})`;
            context.lineWidth = 0.65;
            context.stroke();
          }
        }

        if (!isCompact && pointer.x > 0 && pointer.y > 0) {
          const distMouse = Math.hypot(pointer.x - a.x, pointer.y - a.y);
          if (distMouse < pointer.radius * 0.85) {
            const strength = 1 - distMouse / (pointer.radius * 0.85);
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(pointer.x, pointer.y);
            context.strokeStyle = `rgba(110, 231, 183, ${0.18 * strength})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      }

      if (!reducedMotion) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const start = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const stop = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    resize();
    if (reducedMotion) {
      draw();
    } else {
      start();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,255,159,0.08),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.07),transparent_35%),linear-gradient(180deg,#020503_0%,#05070d_48%,#010302_100%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,3,2,0.82),transparent_42%,rgba(1,3,2,0.86))]" />
    </div>
  );
}
