"use client";

import { ExternalLink, Eye } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { MotionReveal } from "@/components/motion-reveal";
import { ProofModal } from "@/components/proof-modal";

type ProjectCardProps = {
  project: {
    title: string;
    eyebrow: string;
    clientName?: string;
    description: string;
    image: string;
    proofImage?: string;
    stack: string[];
    bullets: string[];
    liveUrl?: string;
    githubUrl?: string;
  };
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isProofOpen, setIsProofOpen] = useState(false);

  return (
    <>
      <MotionReveal delay={index * 0.06} className="h-full">
        <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-fuchsia-300/35 hover:shadow-[0_0_48px_rgba(217,70,239,0.13)]">
          <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-black/40">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              loading="lazy"
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute right-3 top-3 rounded-full border border-emerald-300/25 bg-black/65 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-emerald-200 backdrop-blur">
              Delivered
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
              {project.eyebrow}
            </p>
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            {project.clientName ? (
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-emerald-300">
                Client: {project.clientName}
              </p>
            ) : null}
            <p className="mt-3 text-sm leading-7 text-white/68">
              {project.description}
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-white/60">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-cyan-300/16 bg-cyan-300/8 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-cyan-100"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan-100 transition hover:border-cyan-300/70 hover:bg-cyan-300/20"
                >
                  <ExternalLink size={15} />
                  Live Site
                </a>
              ) : null}
              {project.proofImage && project.clientName ? (
                <button
                  type="button"
                  onClick={() => setIsProofOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md border border-fuchsia-300/25 bg-fuchsia-300/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-fuchsia-100 transition hover:border-fuchsia-300/60 hover:bg-fuchsia-300/18"
                >
                  <Eye size={15} />
                  Proof
                </button>
              ) : null}
              {!project.liveUrl && !project.proofImage ? (
                <span className="inline-flex items-center gap-2 rounded-md border border-emerald-300/16 bg-emerald-300/[0.06] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-100/80">
                  Client delivery
                </span>
              ) : null}
            </div>
          </div>
        </article>
      </MotionReveal>

      {project.proofImage && project.clientName ? (
        <ProofModal
          isOpen={isProofOpen}
          image={project.proofImage}
          title={project.title}
          clientName={project.clientName}
          onClose={() => setIsProofOpen(false)}
        />
      ) : null}
    </>
  );
}
