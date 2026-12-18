"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle, Send, X } from "lucide-react";
import { FormEvent, useEffect } from "react";
import { budgetOptions } from "@/lib/services";

type BookingModalProps = {
  isOpen: boolean;
  selectedService: string;
  onClose: () => void;
};

const contactEmail = "udaypayghon@gmail.com";
const whatsappLink = "https://wa.me/919373117712";

export function BookingModal({
  isOpen,
  selectedService,
  onClose,
}: BookingModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const budget = String(formData.get("budget") ?? "");
    const message = String(formData.get("message") ?? "");

    const subject = encodeURIComponent(`Project inquiry: ${selectedService}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Service selected: ${selectedService}`,
        `Budget: ${budget}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-black/78 px-4 py-8 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book a project"
            className="relative w-full max-w-2xl overflow-hidden rounded-lg border border-cyan-300/24 bg-[#05070d] shadow-[0_0_90px_rgba(34,211,238,0.18)]"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
                  Limited slots available
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Start your project
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close booking modal"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-white/70 transition hover:border-fuchsia-300/50 hover:text-fuchsia-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-5 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/52">
                    Name
                  </span>
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    className="h-12 rounded-md border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/28 focus:border-cyan-300/60"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/52">
                    Email
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="h-12 rounded-md border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/28 focus:border-cyan-300/60"
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/52">
                  Service selected
                </span>
                <input
                  name="service"
                  value={selectedService}
                  readOnly
                  className="h-12 rounded-md border border-emerald-300/18 bg-emerald-300/[0.06] px-4 text-emerald-100 outline-none transition focus:border-emerald-300/60"
                />
              </label>

              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/52">
                  Budget
                </span>
                <select
                  name="budget"
                  required
                  className="h-12 rounded-md border border-white/10 bg-[#090d18] px-4 text-white outline-none transition focus:border-cyan-300/60"
                >
                  {budgetOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/52">
                  Message
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me what you want to build..."
                  className="resize-none rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-cyan-300/60"
                />
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-3 rounded-md border border-cyan-300/40 bg-cyan-300 px-5 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white"
                >
                  <Send className="h-4 w-4" />
                  Send Inquiry
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-3 rounded-md border border-emerald-300/25 bg-emerald-300/10 px-5 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-emerald-100 transition hover:border-emerald-300/60"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>

              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white/48 transition hover:text-cyan-200"
              >
                <Mail className="h-4 w-4" />
                Prefer email? {contactEmail}
              </a>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
