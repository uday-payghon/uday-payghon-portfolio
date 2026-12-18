"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Eye, Quote, Star } from "lucide-react";
import { useState } from "react";
import { ProofModal } from "@/components/proof-modal";
import type { ClientWork } from "@/lib/clients";

type ClientCardProps = ClientWork & {
  index: number;
};

export function ClientCard({
  name,
  initials,
  role,
  projectTitle,
  quote,
  liveLink,
  proofImage,
  verified,
  deliveryTag,
  index,
}: ClientCardProps) {
  const [isProofOpen, setIsProofOpen] = useState(false);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.5,
          delay: index * 0.07,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative flex h-full flex-col justify-between rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-white/[0.05] hover:shadow-[0_0_40px_rgba(110,231,183,0.12)]"
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cyan-300/30 bg-cyan-300/10 font-mono text-xs font-bold text-cyan-200">
                {initials}
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">{name}</h3>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/50">
                  {role}
                </p>
              </div>
            </div>

            {verified ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-emerald-200">
                <CheckCircle2 className="h-3 w-3" />
                Verified
              </span>
            ) : null}
          </div>

          <div
            aria-label="5 out of 5 stars"
            className="mt-4 flex items-center gap-1 text-amber-300"
          >
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Star key={starIndex} className="h-3.5 w-3.5 fill-amber-300" />
            ))}
            <span className="ml-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/45">
              {projectTitle}
            </span>
          </div>

          <blockquote className="relative mt-4 text-sm leading-7 text-white/75">
            <Quote
              aria-hidden="true"
              className="mb-1.5 h-4 w-4 text-cyan-300/60"
            />
            “{quote}”
          </blockquote>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-emerald-300">
            {deliveryTag}
          </span>

          <div className="flex items-center gap-2">
            {liveLink ? (
              <a
                href={liveLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-300/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live
              </a>
            ) : null}
            {proofImage ? (
              <button
                type="button"
                onClick={() => setIsProofOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-fuchsia-300/25 bg-fuchsia-300/10 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-fuchsia-100 transition hover:border-fuchsia-300/60 hover:bg-fuchsia-300/20"
              >
                <Eye className="h-3.5 w-3.5" />
                Proof
              </button>
            ) : null}
          </div>
        </div>
      </motion.article>

      {proofImage ? (
        <ProofModal
          isOpen={isProofOpen}
          image={proofImage}
          title={projectTitle}
          clientName={name}
          onClose={() => setIsProofOpen(false)}
        />
      ) : null}
    </>
  );
}
