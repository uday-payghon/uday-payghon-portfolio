"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const STATUS_LINES = ["> online_", "> hi uday!", "> beep boop", "> 0ms ping"];

type CyberRobotProps = {
  size?: number;
  showStatus?: boolean;
  className?: string;
};

export function CyberRobot({
  size = 96,
  showStatus = true,
  className,
}: CyberRobotProps) {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLButtonElement | null>(null);
  const headRef = useRef<SVGGElement | null>(null);
  const eyesRef = useRef<SVGGElement | null>(null);
  const sparklesRef = useRef<SVGGElement | null>(null);
  const mouthRef = useRef<SVGPathElement | null>(null);
  const bodyRef = useRef<SVGGElement | null>(null);
  const rightPawRef = useRef<SVGGElement | null>(null);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [isLaptopMode, setIsLaptopMode] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);
  const laptopTimerRef = useRef<number | null>(null);

  // Silky 60fps lerp tracking directly on SVG nodes (zero React re-renders per mouse move)
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      return;
    }

    const target = { ex: 0, ey: 0, hx: 0, hy: 0, tilt: 0 };
    const current = { ex: 0, ey: 0, hx: 0, hy: 0, tilt: 0 };
    let frame = 0;
    const startTime = performance.now();

    const handlePointerMove = (event: PointerEvent) => {
      const el = wrapperRef.current;
      if (!el) {
        return;
      }

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const dist = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, dist / 260);

      target.ex = (dx / dist) * 5.2 * pull;
      target.ey = (dy / dist) * 3.1 * pull;
      target.hx = (dx / dist) * 2.6 * pull;
      target.hy = (dy / dist) * 1.4 * pull;
      target.tilt = Math.max(
        -10,
        Math.min(10, (dx / Math.max(window.innerWidth * 0.55, 1)) * 12),
      );
    };

    const handlePointerLeave = () => {
      target.ex = 0;
      target.ey = 0;
      target.hx = 0;
      target.hy = 0;
      target.tilt = 0;
    };

    const tick = (now: number) => {
      const ease = 0.14;
      current.ex += (target.ex - current.ex) * ease;
      current.ey += (target.ey - current.ey) * ease;
      current.hx += (target.hx - current.hx) * 0.1;
      current.hy += (target.hy - current.hy) * 0.1;
      current.tilt += (target.tilt - current.tilt) * 0.1;

      const bob = Math.sin((now - startTime) * 0.0024) * 1.4;

      if (bodyRef.current) {
        bodyRef.current.style.transform = `translate3d(0, ${bob.toFixed(2)}px, 0)`;
      }
      if (headRef.current) {
        headRef.current.style.transform = `translate3d(${current.hx.toFixed(2)}px, ${(current.hy + bob * 0.55).toFixed(2)}px, 0) rotate(${current.tilt.toFixed(2)}deg)`;
      }
      if (eyesRef.current) {
        eyesRef.current.style.transform = `translate3d(${current.ex.toFixed(2)}px, ${current.ey.toFixed(2)}px, 0)`;
      }
      if (sparklesRef.current) {
        sparklesRef.current.style.transform = `translate3d(${(current.ex * 0.3).toFixed(2)}px, ${(current.ey * 0.3).toFixed(2)}px, 0)`;
      }
      if (mouthRef.current) {
        mouthRef.current.style.transform = `translate3d(${(current.ex * 0.35).toFixed(2)}px, ${(current.ey * 0.25).toFixed(2)}px, 0)`;
      }
      if (rightPawRef.current) {
        const wave = Math.sin((now - startTime) * 0.009) * 8;
        rightPawRef.current.style.transformOrigin = "62px 62px";
        rightPawRef.current.style.transform = `rotate(${wave.toFixed(1)}deg)`;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  // Occasional cute natural blink (sometimes a quick double-blink)
  useEffect(() => {
    let timeoutId = 0;

    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2800;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          if (Math.random() > 0.72) {
            window.setTimeout(() => {
              setIsBlinking(true);
              window.setTimeout(() => setIsBlinking(false), 120);
            }, 130);
          }
        }, 135);
        scheduleBlink();
      }, delay);
    };

    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  const triggerLaptopMoment = () => {
    setIsLaptopMode(true);
    setIsHappy(true);
    if (laptopTimerRef.current) {
      window.clearTimeout(laptopTimerRef.current);
    }
    laptopTimerRef.current = window.setTimeout(() => {
      setIsLaptopMode(false);
      setIsHappy(false);
      laptopTimerRef.current = null;
    }, 2000);
  };

  // Show the laptop + "Hello There!" thought bubble briefly every ~8s
  useEffect(() => {
    const initial = window.setTimeout(triggerLaptopMoment, 1800);
    const interval = window.setInterval(triggerLaptopMoment, 8500);

    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
      if (laptopTimerRef.current) {
        window.clearTimeout(laptopTimerRef.current);
      }
    };
  }, []);

  const handleInteract = () => {
    setStatusIndex((prev) => (prev + 1) % STATUS_LINES.length);
    triggerLaptopMoment();
  };

  const height = Math.round(size * 0.82);

  return (
    <button
      ref={wrapperRef}
      type="button"
      onClick={handleInteract}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Interactive cyber robot mascot that follows your cursor"
      title="Move your mouse — click to say hi!"
      className={cn(
        "group relative inline-flex shrink-0 cursor-pointer items-end gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-cyan-300",
        className,
      )}
    >
      <svg
        width={size}
        height={height}
        viewBox="0 0 96 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible drop-shadow-[0_0_20px_rgba(34,211,238,0.28)] transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      >
        {/* Cute "Hello There!" thought bubble during laptop mode */}
        <g
          style={{
            opacity: isLaptopMode ? 1 : 0,
            transform: isLaptopMode
              ? "translate3d(0, 0, 0) scale(1)"
              : "translate3d(0, 6px, 0) scale(0.88)",
            transformOrigin: "78px 10px",
            transition: "opacity 260ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            pointerEvents: "none",
          }}
        >
          <circle cx="67" cy="14" r="2.2" fill="#0d1526" stroke="rgba(110,231,183,0.65)" strokeWidth="1" />
          <circle cx="72.5" cy="9" r="3" fill="#0d1526" stroke="rgba(110,231,183,0.65)" strokeWidth="1" />
          <rect
            x="71"
            y="-14"
            width="66"
            height="20"
            rx="10"
            fill="#0b1322"
            stroke="rgba(110,231,183,0.72)"
            strokeWidth="1.2"
          />
          <text
            x="104"
            y="-1"
            textAnchor="middle"
            fill="#a7f3d0"
            fontSize="8.5"
            fontFamily="var(--font-mono), monospace"
            fontWeight="600"
          >
            Hello There!
          </text>
        </g>
        <defs>
          <radialGradient id={`${uid}-base`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(34,211,238,0.52)" />
            <stop offset="100%" stopColor="rgba(34,211,238,0)" />
          </radialGradient>
          <linearGradient id={`${uid}-shell`} x1="18" y1="16" x2="78" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16233a" />
            <stop offset="55%" stopColor="#0d1628" />
            <stop offset="100%" stopColor="#09101d" />
          </linearGradient>
          <linearGradient id={`${uid}-visor`} x1="25" y1="26" x2="71" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#040b18" />
            <stop offset="100%" stopColor="#010409" />
          </linearGradient>
          <linearGradient id={`${uid}-sheen`} x1="28" y1="25" x2="54" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <radialGradient id={`${uid}-cheek`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(244,114,182,0.55)" />
            <stop offset="100%" stopColor="rgba(244,114,182,0)" />
          </radialGradient>
          <radialGradient id={`${uid}-orb`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={isHappy ? "rgba(244,114,182,0.55)" : "rgba(110,231,183,0.45)"} />
            <stop offset="100%" stopColor="rgba(110,231,183,0)" />
          </radialGradient>
        </defs>

        {/* Ground glow perched on terminal edge */}
        <ellipse cx="48" cy="74" rx="28" ry="4" fill={`url(#${uid}-base)`} />

        {/* Body & cute paws */}
        <g ref={bodyRef} style={{ willChange: "transform" }}>
          <path
            d="M27 72C27 63.163 34.163 56 43 56H53C61.837 56 69 63.163 69 72V73H27V72Z"
            fill={`url(#${uid}-shell)`}
            stroke="rgba(34,211,238,0.5)"
            strokeWidth="1.5"
          />
          {/* Chest mini status LEDs */}
          <rect x="40" y="63" width="16" height="5" rx="2.5" fill="#040812" stroke="rgba(110,231,183,0.2)" strokeWidth="0.9" />
          <circle cx="44.5" cy="65.5" r="1.3" fill="#6ee7b7" className="animate-pulse" />
          <circle cx="48" cy="65.5" r="1.3" fill="#22d3ee" />
          <circle cx="51.5" cy="65.5" r="1.3" fill={isHappy ? "#f472b6" : "#6ee7b7"} />

          {/* Left resting paw */}
          <ellipse cx="30" cy="71.5" rx="5.5" ry="3.4" fill="#132036" stroke="rgba(34,211,238,0.55)" strokeWidth="1.2" />

          {/* Right paw (subtly waves when hovered/happy) */}
          <g ref={rightPawRef} style={{ willChange: "transform" }}>
            <ellipse
              cx={isLaptopMode ? 62 : isHappy || isHovered ? 68 : 66}
              cy={isLaptopMode ? 67 : isHappy || isHovered ? 63 : 71.5}
              rx="5.5"
              ry="3.4"
              fill="#132036"
              stroke="rgba(110,231,183,0.65)"
              strokeWidth="1.2"
              style={{ transition: "cx 220ms ease, cy 220ms ease" }}
            />
          </g>

          {/* Mini cyber laptop popping into her hands for 2s */}
          <g
            style={{
              opacity: isLaptopMode ? 1 : 0,
              transform: isLaptopMode
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 8px, 0) scale(0.8)",
              transformOrigin: "48px 66px",
              transition: "opacity 220ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
              pointerEvents: "none",
            }}
          >
            {/* Laptop lid / glowing screen */}
            <rect
              x="33"
              y="55"
              width="30"
              height="16"
              rx="2.6"
              fill="#091325"
              stroke="#22d3ee"
              strokeWidth="1.3"
            />
            <rect x="35.5" y="57.5" width="25" height="11" rx="1.2" fill="#030914" />
            {/* Tiny animated code lines on laptop screen */}
            <line x1="38" y1="60.5" x2="49" y2="60.5" stroke="#6ee7b7" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="38" y1="63.5" x2="56" y2="63.5" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
            <line x1="38" y1="66.5" x2="45" y2="66.5" stroke="#f472b6" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
            {/* Tiny laptop keyboard base */}
            <path
              d="M28 71H68L70 73.2H26L28 71Z"
              fill="#15233b"
              stroke="rgba(110,231,183,0.6)"
              strokeWidth="1"
            />
          </g>
        </g>

        {/* Head group */}
        <g
          ref={headRef}
          style={{
            transformOrigin: "48px 42px",
            willChange: "transform",
          }}
        >
          {/* Antenna */}
          <path
            d="M48 18C48 13.5 48 10 48 7.5"
            stroke="rgba(110,231,183,0.75)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="48" cy="6" r="8" fill={`url(#${uid}-orb)`} />
          <circle
            cx="48"
            cy="6"
            r="3.8"
            fill={isHappy ? "#f472b6" : "#6ee7b7"}
            className="animate-pulse"
          />
          <circle cx="46.8" cy="4.8" r="1.2" fill="#ffffff" opacity="0.85" />

          {/* Cute rounded ear pods */}
          <rect
            x="11"
            y="30"
            width="8"
            height="17"
            rx="4"
            fill="#101b30"
            stroke="rgba(34,211,238,0.6)"
            strokeWidth="1.4"
          />
          <rect x="13.5" y="34" width="3" height="9" rx="1.5" fill="rgba(110,231,183,0.45)" />

          <rect
            x="77"
            y="30"
            width="8"
            height="17"
            rx="4"
            fill="#101b30"
            stroke="rgba(34,211,238,0.6)"
            strokeWidth="1.4"
          />
          <rect x="79.5" y="34" width="3" height="9" rx="1.5" fill="rgba(110,231,183,0.45)" />

          {/* Chibi rounded head shell */}
          <rect
            x="17"
            y="17"
            width="62"
            height="41"
            rx="18"
            fill={`url(#${uid}-shell)`}
            stroke="rgba(34,211,238,0.8)"
            strokeWidth="1.7"
          />
          {/* Subtle top specular rim */}
          <path
            d="M28 21.5H68"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Glassy dark visor */}
          <rect
            x="24"
            y="25"
            width="48"
            height="25"
            rx="11"
            fill={`url(#${uid}-visor)`}
            stroke="rgba(110,231,183,0.38)"
            strokeWidth="1.1"
          />
          {/* Visor reflection */}
          <path
            d="M31 27.5H52C44 33 34 38 26 42V34C26 30.4 28.1 27.5 31 27.5Z"
            fill={`url(#${uid}-sheen)`}
          />

          {/* Soft blushing cheeks */}
          <ellipse
            cx="30.5"
            cy="41.5"
            rx="4.2"
            ry="2.2"
            fill={`url(#${uid}-cheek)`}
            opacity={isHappy || isHovered ? 0.95 : 0.45}
            style={{ transition: "opacity 240ms ease" }}
          />
          <ellipse
            cx="65.5"
            cy="41.5"
            rx="4.2"
            ry="2.2"
            fill={`url(#${uid}-cheek)`}
            opacity={isHappy || isHovered ? 0.95 : 0.45}
            style={{ transition: "opacity 240ms ease" }}
          />

          {/* Eyes tracking pointer */}
          <g ref={eyesRef} style={{ willChange: "transform" }}>
            {isHappy ? (
              <>
                <path
                  d="M33.5 37.5C35.2 32.8 39.8 32.8 41.5 37.5"
                  stroke="#6ee7b7"
                  strokeWidth="2.9"
                  strokeLinecap="round"
                />
                <path
                  d="M54.5 37.5C56.2 32.8 60.8 32.8 62.5 37.5"
                  stroke="#6ee7b7"
                  strokeWidth="2.9"
                  strokeLinecap="round"
                />
              </>
            ) : isBlinking ? (
              <>
                <path
                  d="M33.5 36.5Q37.5 38.5 41.5 36.5"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M54.5 36.5Q58.5 38.5 62.5 36.5"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                {/* Left big cute glowing eye */}
                <ellipse cx="37.5" cy="36" rx="5.1" ry="5.6" fill="#22d3ee" />
                {/* Right big cute glowing eye */}
                <ellipse cx="58.5" cy="36" rx="5.1" ry="5.6" fill="#22d3ee" />
                {/* Dual catchlight sparkles */}
                <g ref={sparklesRef}>
                  <circle cx="39.3" cy="34" r="1.9" fill="#ecfeff" />
                  <circle cx="35.6" cy="38.2" r="0.9" fill="#cffafe" opacity="0.9" />
                  <circle cx="60.3" cy="34" r="1.9" fill="#ecfeff" />
                  <circle cx="56.6" cy="38.2" r="0.9" fill="#cffafe" opacity="0.9" />
                </g>
              </>
            )}
          </g>

          {/* Tiny cute mouth */}
          <path
            ref={mouthRef}
            d={isHappy ? "M44 43.2Q48 46.8 52 43.2" : "M45 43.8Q48 45.8 51 43.8"}
            stroke={isHappy ? "#f472b6" : "#6ee7b7"}
            strokeWidth="1.7"
            strokeLinecap="round"
            style={{ willChange: "transform" }}
          />
        </g>
      </svg>

      {showStatus ? (
        <span
          className={cn(
            "mb-3.5 hidden rounded-full border px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.12em] backdrop-blur transition-all duration-200 sm:inline-block",
            isHappy
              ? "border-fuchsia-300/45 bg-fuchsia-300/12 text-fuchsia-100"
              : "border-emerald-300/25 bg-black/75 text-emerald-200 group-hover:border-emerald-300/60",
          )}
        >
          {isHappy ? STATUS_LINES[statusIndex] : STATUS_LINES[0]}
        </span>
      ) : null}
    </button>
  );
}
