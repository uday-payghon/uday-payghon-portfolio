"use client";

import { Check, Copy, MessageCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionShell } from "@/components/section-shell";
import { contactChannels, profile, socials } from "@/lib/constants";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, "", "Message:", message].join("\n"),
    );

    setSubmitted(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title="Have an idea to ship? Send the signal."
      className="pb-20"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <MotionReveal className="h-full">
          <div className="flex h-full flex-col justify-between rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
            <div>
              <p className="text-lg leading-8 text-white/72">
                I’m open to cyber-security projects, full-stack builds, AI
                integrations, Android app prototypes, and practical product ideas
                that need clean, dependable execution.
              </p>

              <div className="mt-7 grid gap-3">
                {contactChannels.map((channel) => {
                  const Icon = channel.icon;
                  const isExternal = channel.href.startsWith("http");
                  const isEmail = channel.label === "Email";

                  return (
                    <div
                      key={channel.label}
                      className="flex items-center justify-between gap-2 rounded-md border border-white/10 bg-black/24 px-4 py-3 text-white/72 transition hover:border-emerald-300/40"
                    >
                      <a
                        href={channel.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noreferrer" : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3 transition hover:text-emerald-200"
                      >
                        <Icon className="h-5 w-5 shrink-0 text-cyan-200" />
                        <span className="truncate font-mono text-xs tracking-[0.12em] sm:tracking-[0.16em]">
                          {channel.value}
                        </span>
                      </a>
                      {isEmail ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white/60 transition hover:border-emerald-300/40 hover:text-emerald-200"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-300" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-md border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-white/78 transition hover:border-cyan-300/50 hover:text-cyan-200"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08} className="h-full">
          <form
            onSubmit={handleSubmit}
            className="h-full rounded-lg border border-white/10 bg-black/35 p-6 shadow-[0_0_54px_rgba(34,211,238,0.1)] backdrop-blur-xl"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/56">
                  Name
                </span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  className="h-12 rounded-md border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/30 focus:border-cyan-300/60"
                />
              </label>
              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/56">
                  Email
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="h-12 rounded-md border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/30 focus:border-cyan-300/60"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/56">
                Message
              </span>
              <textarea
                name="message"
                rows={6}
                placeholder="Tell me what you want to build..."
                required
                className="resize-none rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-cyan-300/60"
              />
            </label>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-3 rounded-md border border-emerald-300/40 bg-emerald-300 px-5 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-white"
              >
                {submitted ? <Check size={16} /> : <Send size={16} />}
                {submitted ? "Opening Mail App..." : "Send Message"}
              </button>
              <a
                href="https://wa.me/919373117712"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-white/10 bg-white/5 px-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white/80 transition hover:border-emerald-300/50 hover:text-emerald-200"
              >
                <MessageCircle size={16} />
                WhatsApp Direct
              </a>
            </div>
            {submitted ? (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 font-mono text-xs text-emerald-300"
              >
                Draft prepared in your email app. Prefer instant chat? Use
                WhatsApp Direct above.
              </p>
            ) : null}
          </form>
        </MotionReveal>
      </div>
    </SectionShell>
  );
}
