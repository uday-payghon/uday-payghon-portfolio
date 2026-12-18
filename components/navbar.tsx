"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0,
      );
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    const ids = ["home", ...navItems.map((item) => item.href.replace("#", ""))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/75 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <Link href="#home" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-cyan-300/50 bg-cyan-300/10 font-mono text-sm font-bold text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,0.25)] transition group-hover:shadow-[0_0_28px_rgba(110,231,183,0.4)]">
            UP
          </span>
          <span className="font-mono text-xs font-semibold tracking-[0.12em] text-white transition group-hover:text-cyan-200 sm:text-sm sm:tracking-[0.16em]">
            Uday Payghon
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const targetId = item.href.replace("#", "");
            const isActive = activeId === targetId;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "rounded-md px-3.5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.2em] transition lg:px-4 lg:text-xs lg:tracking-[0.22em]",
                  isActive
                    ? "bg-cyan-300/10 text-cyan-200 shadow-[inset_0_-1px_0_rgba(34,211,238,0.65)]"
                    : "text-white/68 hover:bg-white/5 hover:text-cyan-200",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setIsOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-white transition hover:border-cyan-300/40 hover:text-cyan-200 md:hidden"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-white/[0.04]"
      >
        <div
          className="h-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-fuchsia-400 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-white/10 bg-background/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => {
              const targetId = item.href.replace("#", "");
              const isActive = activeId === targetId;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-md px-4 py-3 font-mono text-xs uppercase tracking-[0.22em] transition",
                    isActive
                      ? "bg-cyan-300/10 text-cyan-200"
                      : "text-white/80 hover:bg-white/5 hover:text-cyan-200",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
