"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Rocket } from "lucide-react";
import { useState } from "react";
import { BookingModal } from "@/components/booking-modal";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionShell } from "@/components/section-shell";
import { ServiceCard } from "@/components/service-card";
import { profile } from "@/lib/constants";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";

export function PricingSection() {
  const [mode, setMode] = useState<"monthly" | "custom">("custom");
  const [selectedService, setSelectedService] = useState("Web Development");
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setIsBookingOpen(true);
  };

  return (
    <>
      <SectionShell
        id="services"
        eyebrow="Services & Pricing"
        title={
          <>
            Turn Your Idea Into a{" "}
            <span className="animated-gradient-text">Scalable Product</span>
          </>
        }
      >
        <MotionReveal>
          <div className="mb-8 grid gap-4 rounded-lg border border-cyan-300/14 bg-cyan-300/[0.035] p-5 backdrop-blur-xl lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-emerald-300">
                Affordable pricing for students &amp; startups
              </p>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-white/62">
                Limited slots available for app, web, and cyber-security work.
                Pick a service, choose your budget, and send the project brief in
                one flow.
              </p>
            </div>
            <div
              role="group"
              aria-label="Pricing model"
              className="flex w-fit rounded-md border border-white/10 bg-black/28 p-1"
            >
              {(["monthly", "custom"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={mode === option}
                  onClick={() => setMode(option)}
                  className={cn(
                    "rounded px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition",
                    mode === option
                      ? "bg-cyan-300 text-black"
                      : "text-white/54 hover:text-cyan-200",
                  )}
                >
                  {option === "monthly" ? "Monthly" : "Custom"}
                </button>
              ))}
            </div>
          </div>
        </MotionReveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="h-full"
              initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.65,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ServiceCard service={service} mode={mode} onSelect={openBooking} />
            </motion.div>
          ))}
        </div>

        <MotionReveal delay={0.12}>
          <div className="mt-8 rounded-lg border border-emerald-300/16 bg-black/34 p-5 backdrop-blur-xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-fuchsia-200">
                  Limited slots available
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Start Your Project Now
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-white/58">
                  Share your idea today and get a practical roadmap for launch,
                  pricing, and delivery timeline.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openBooking("Custom Project")}
                  className="inline-flex h-12 items-center justify-center gap-3 rounded-md border border-emerald-300/40 bg-emerald-300 px-5 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white"
                >
                  <Rocket className="h-4 w-4" />
                  Start Your Project Now
                </button>
                <a
                  href="https://wa.me/919373117712"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-3 rounded-md border border-white/10 bg-white/5 px-5 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-white/78 transition hover:border-cyan-300/50 hover:text-cyan-200"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-12 items-center justify-center gap-3 rounded-md border border-white/10 bg-white/5 px-5 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-white/78 transition hover:border-fuchsia-300/50 hover:text-fuchsia-200"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </SectionShell>

      <BookingModal
        isOpen={isBookingOpen}
        selectedService={selectedService}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}
