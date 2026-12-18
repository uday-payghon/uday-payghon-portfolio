import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { navItems, profile, socials } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-cyan-300/40 bg-cyan-300/10 font-mono text-xs font-bold text-cyan-200">
            UP
          </span>
          <div>
            <p className="font-mono text-sm font-semibold text-white">
              Uday Payghon
            </p>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/45">
              {profile.tagline}
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-[0.2em] text-white/55 transition hover:text-cyan-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-white/5 text-white/65 transition hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-md border border-emerald-300/25 bg-emerald-300/10 px-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-emerald-200 transition hover:border-emerald-300/60"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {year} Uday Payghon. All rights reserved.</p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
