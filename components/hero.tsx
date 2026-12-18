"use client";

import { motion } from "framer-motion";
import { ArrowDown, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { BinaryRain } from "@/components/BinaryRain";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/brand-icons";
import { CyberButton } from "@/components/cyber-button";
import { CyberRobot } from "@/components/cyber-robot";
import { TypingLine } from "@/components/typing-line";
import { contactChannels, profile } from "@/lib/constants";

const terminalHighlights = [
  { role: "Internship", value: "Google — VAPT" },
  { role: "Trainee", value: "MSPL — App Dev" },
  { role: "Community", value: "Sign2Tech — Mentor" },
  { role: "Security", value: "Bug Bounty & HOF" },
];

export function Hero() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      window.setTimeout(() => setCopiedLabel(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="home"
      className="relative z-10 isolate mx-auto flex min-h-screen w-full max-w-7xl items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-10"
    >
      <BinaryRain />

      <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 font-mono text-xs uppercase tracking-[0.26em] text-cyan-100">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.9)]" />
            </span>
            Available for projects &amp; roles
          </div>

          <h1 className="hacker-flicker max-w-4xl text-5xl font-bold leading-[0.98] text-white sm:text-7xl lg:text-8xl">
            Uday{" "}
            <span className="animated-gradient-text block sm:inline">
              Payghon
              <span
                aria-hidden="true"
                className="ml-1 inline-block text-emerald-300 animate-pulse"
              >
                _
              </span>
            </span>
          </h1>

          <TypingLine />

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            I build Android apps, modern websites, and practical cyber-security
            solutions — combining clean interfaces, scalable architecture, and
            real-world defense.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              const isExternal = channel.href.startsWith("http");
              const isCopyable =
                channel.label === "Email" || channel.label === "Phone";
              const isCopied = copiedLabel === channel.label;

              return (
                <div
                  key={channel.label}
                  className="inline-flex items-center overflow-hidden rounded-md border border-white/10 bg-white/[0.04] font-mono text-xs text-white/72 backdrop-blur transition hover:border-emerald-300/45"
                >
                  <a
                    href={channel.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-2 px-3 py-2 transition hover:text-emerald-200"
                  >
                    <Icon className="h-4 w-4 text-cyan-200" />
                    {channel.value}
                  </a>
                  {isCopyable ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.label, channel.value)}
                      aria-label={`Copy ${channel.label}`}
                      title={`Copy ${channel.label}`}
                      className="border-l border-white/10 px-2.5 py-2 text-white/45 transition hover:bg-white/5 hover:text-emerald-300"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <CyberButton href="#projects">View Projects</CyberButton>
            <CyberButton href="#credentials" variant="ghost">
              Resume / CV
            </CyberButton>
            <CyberButton href="#contact" variant="ghost">
              Contact
            </CyberButton>
          </div>

          <div className="mt-6 flex items-center gap-3 lg:hidden">
            <a
              aria-label="GitHub"
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-white/70 transition hover:border-cyan-300/50 hover:text-cyan-200"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              aria-label="LinkedIn"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-white/70 transition hover:border-cyan-300/50 hover:text-cyan-200"
            >
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              aria-label="Email"
              href={`mailto:${profile.email}`}
              className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-white/70 transition hover:border-fuchsia-300/50 hover:text-fuchsia-200"
            >
              <Mail size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 20, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-1 flex flex-wrap items-end justify-between gap-3">
            <CyberRobot />
            <div className="mb-2 flex flex-wrap items-center justify-end gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/55 px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] text-white/75 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/55 px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] text-white/75 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profile.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode profile"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/55 px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] text-white/75 backdrop-blur-md transition hover:border-emerald-300/50 hover:text-emerald-200"
              >
                <LeetCodeIcon className="h-4 w-4 text-amber-300" />
                LeetCode
              </a>
            </div>
          </div>

          <div className="terminal-panel relative overflow-hidden rounded-lg border border-white/12 bg-black/50 p-5 shadow-[0_0_70px_rgba(34,211,238,0.14)] backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-300" />
                <span className="h-3 w-3 rounded-full bg-emerald-300" />
              </div>
              <span className="font-mono text-xs text-white/50">
                cyberuday.shell
              </span>
            </div>

            <div className="space-y-4 font-mono text-sm text-white/80">
              <p>
                <span className="text-emerald-300">$</span> whoami --profile uday
              </p>
              <p className="text-cyan-200">Loading Mr. Uday Payghon data...</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {terminalHighlights.map((item) => (
                  <div
                    key={item.value}
                    className="rounded-md border border-cyan-300/14 bg-white/[0.035] p-4 transition duration-200 hover:border-emerald-300/35 hover:bg-emerald-300/[0.05]"
                  >
                    <span className="text-[0.68rem] uppercase tracking-[0.22em] text-white/45">
                      {item.role}
                    </span>
                    <p className="mt-2 text-cyan-100">{item.value}</p>
                  </div>
                ))}
              </div>
              <p className="flex flex-wrap items-center gap-x-2">
                <span className="text-fuchsia-300">status:</span>
                <span className="text-emerald-300">
                  Open for freelance, VAPT &amp; internships
                </span>
              </p>
              <p className="text-white/50">
                <span className="text-emerald-300">$</span> ready --connect
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-3.5 w-2 translate-y-0.5 bg-emerald-300 animate-pulse"
                />
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 text-white/45 transition hover:text-cyan-200 md:block"
      >
        <ArrowDown className="animate-bounce" size={24} />
      </a>

      <div className="fixed bottom-6 right-6 z-40 hidden gap-2.5 lg:flex">
        <a
          aria-label="GitHub"
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-black/60 text-white/70 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-cyan-200"
        >
          <GitHubIcon className="h-[18px] w-[18px]" />
        </a>
        <a
          aria-label="LinkedIn"
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-black/60 text-white/70 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-cyan-200"
        >
          <LinkedInIcon className="h-[18px] w-[18px]" />
        </a>
        <a
          aria-label="Email"
          href={`mailto:${profile.email}`}
          className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-black/60 text-white/70 backdrop-blur-md transition hover:border-fuchsia-300/50 hover:text-fuchsia-200"
        >
          <Mail size={18} />
        </a>
      </div>
    </section>
  );
}
