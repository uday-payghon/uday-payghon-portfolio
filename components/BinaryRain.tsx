"use client";

import { useEffect, useRef } from "react";

const DESKTOP_FPS = 24;
const MOBILE_FPS = 12;

const TERMUX_SNIPPETS = [
  "$ pkg update && pkg upgrade -y",
  "$ termux-setup-storage --verified",
  "$ nmap -sV -sC -T4 10.0.4.21",
  "[OPEN] 443/tcp https TLSv1.3",
  "$ nuclei -t cves/ -u https://target.app",
  "[INFO] XSS probe sanitized -> 0 leaks",
  "$ sqlmap -u /api/v1/auth --batch --risk=2",
  "$ burpsuite --proxy 127.0.0.1:8080",
  "$ adb logcat | grep -iE 'token|auth'",
  "$ openssl s_client -connect api:443",
  "[OK] HSTS + CSP headers enforced",
  "$ wireshark -k -i wlan0 -f 'tcp port 443'",
  "$ python3 audit.py --vapt --gemini-ai",
  "[SEC] JWT signature RS256 verified",
  "$ ssh -i ~/.ssh/id_ed25519 uday@node",
  "[FIREWALL] rate-limit active: 120 req/m",
  "$ git commit -m 'harden auth middleware'",
  "[PASS] OWASP Top 10 checks green",
];

type CodeStream = {
  x: number;
  y: number;
  speed: number;
  text: string;
  alpha: number;
  tone: "emerald" | "cyan" | "muted";
};

function prefersLightMode(width: number) {
  return (
    width < 768 ||
    window.matchMedia("(pointer: coarse), (hover: none)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function BinaryRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;

    if (!canvas || !wrapper) {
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
    let lastFrame = 0;
    let width = 0;
    let height = 0;
    let fontSize = 12;
    let frameInterval = 1000 / DESKTOP_FPS;
    let isLight = false;
    let streams: CodeStream[] = [];
    let parallaxX = 0;
    let parallaxY = 0;
    let targetParallaxX = 0;
    let targetParallaxY = 0;

    const buildStreams = () => {
      const lanes = isLight ? 4 : Math.max(6, Math.min(10, Math.floor(width / 175)));
      const laneWidth = width / lanes;

      streams = Array.from({ length: lanes * 2 }, (_, idx) => {
        const lane = idx % lanes;
        const rowOffset = Math.floor(idx / lanes);
        const snippet = TERMUX_SNIPPETS[idx % TERMUX_SNIPPETS.length];
        const tone: CodeStream["tone"] =
          snippet.startsWith("[OK]") || snippet.startsWith("[PASS]")
            ? "emerald"
            : snippet.startsWith("$")
              ? "cyan"
              : "muted";

        return {
          x: lane * laneWidth + (rowOffset * 28) % Math.max(30, laneWidth * 0.45),
          y: ((idx * 97) % Math.max(200, height)) - rowOffset * 140,
          speed: isLight ? 0.45 : 0.65 + (idx % 4) * 0.22,
          text: snippet,
          alpha: isLight ? 0.22 : 0.24 + (idx % 3) * 0.08,
          tone,
        };
      });
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      isLight = prefersLightMode(width);

      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        isLight ? 1 : 1.5,
      );

      fontSize = isLight ? 11 : 12.5;
      frameInterval = 1000 / (isLight ? MOBILE_FPS : DESKTOP_FPS);

      if (isLight) {
        parallaxX = 0;
        parallaxY = 0;
        targetParallaxX = 0;
        targetParallaxY = 0;
      }

      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
      context.textBaseline = "top";

      buildStreams();
    };

    const draw = (timestamp: number) => {
      if (!reducedMotion) {
        animationFrame = window.requestAnimationFrame(draw);
      }

      if (!reducedMotion && timestamp - lastFrame < frameInterval) {
        return;
      }

      lastFrame = timestamp;
      parallaxX += (targetParallaxX - parallaxX) * (isLight ? 0 : 0.04);
      parallaxY += (targetParallaxY - parallaxY) * (isLight ? 0 : 0.04);

      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(parallaxX, parallaxY);

      for (let i = 0; i < streams.length; i += 1) {
        const stream = streams[i];

        if (!reducedMotion) {
          stream.y += stream.speed;
          if (stream.y > height + 30) {
            stream.y = -32 - (i % 3) * 24;
            stream.text =
              TERMUX_SNIPPETS[
                (i + Math.floor(timestamp / 400)) % TERMUX_SNIPPETS.length
              ];
          }
        }

        const edgeFade = Math.min(
          1,
          Math.max(0.15, 1 - Math.abs(stream.y / height - 0.45) * 1.4),
        );
        const alpha = stream.alpha * edgeFade;

        context.fillStyle =
          stream.tone === "emerald"
            ? `rgba(110, 231, 183, ${alpha})`
            : stream.tone === "cyan"
              ? `rgba(34, 211, 238, ${alpha})`
              : `rgba(148, 163, 184, ${alpha * 0.9})`;

        context.fillText(stream.text, stream.x, stream.y);
      }

      context.restore();
    };

    const start = () => {
      if (!animationFrame) {
        lastFrame = 0;
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const stop = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (isLight) {
        return;
      }

      const rect = wrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      targetParallaxX = ((event.clientX - centerX) / rect.width) * 14;
      targetParallaxY = ((event.clientY - centerY) / rect.height) * 8;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrapper);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    resize();
    if (reducedMotion) {
      draw(0);
    } else {
      start();
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-0 z-0 h-full w-screen -translate-x-1/2 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-70 md:opacity-85"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_40%,transparent_0%,rgba(5,7,13,0.48)_52%,rgba(5,7,13,0.92)_100%),linear-gradient(90deg,rgba(5,7,13,0.82),transparent_38%,rgba(5,7,13,0.84))]" />
      <div className="hero-scanline absolute inset-x-0 top-0 hidden h-20 opacity-30 md:block" />
    </div>
  );
}
