import { MapPin } from "lucide-react";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionShell } from "@/components/section-shell";
import { timeline } from "@/lib/constants";

export function Experience() {
  return (
    <SectionShell
      id="experience"
      eyebrow="Experience Earned / Milestones"
      title="A Journey of Growth"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {timeline.map((item, index) => (
          <MotionReveal key={item.label} delay={index * 0.08} className="h-full">
            <article className="group flex h-full flex-col rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-[0_0_40px_rgba(34,211,238,0.12)]">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300">
                    {item.period}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {item.label}
                  </h3>
                </div>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-emerald-300/25 bg-emerald-300/10 shadow-[0_0_28px_rgba(110,231,183,0.13)] transition group-hover:border-cyan-300/45 group-hover:bg-cyan-300/15">
                  <item.icon className="h-5 w-5 text-emerald-300 transition group-hover:text-cyan-200" />
                </div>
              </div>

              {item.location ? (
                <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-md border border-white/10 bg-black/28 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/58">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                  {item.location}
                </p>
              ) : null}

              <p className="mt-4 text-sm leading-7 text-white/68">
                {item.description}
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-6 text-white/60">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </MotionReveal>
        ))}
      </div>
    </SectionShell>
  );
}
