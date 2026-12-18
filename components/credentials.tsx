import { MotionReveal } from "@/components/motion-reveal";
import { SectionShell } from "@/components/section-shell";
import {
  achievements,
  collegeCoursework,
  coursework,
  education,
  interests,
  responsibilities,
} from "@/lib/constants";

export function Credentials() {
  return (
    <SectionShell
      id="credentials"
      eyebrow="Proof / Resume Data"
      title="Education, achievements, coursework, and responsibility in one sharp view."
    >

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <MotionReveal className="h-full">
          <div className="h-full rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
            <h3 className="text-2xl font-semibold text-white">Education</h3>
            <div className="mt-6 space-y-5">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="border-l border-cyan-300/30 pl-5"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
                    {item.period}
                  </p>
                  <h4 className="mt-2 text-lg font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-emerald-300">
                    {item.meta}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/62">
                    {item.place}
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-white/50">
                    Score / Status: {item.score}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08} className="h-full">
          <div className="h-full rounded-lg border border-white/10 bg-black/32 p-6 backdrop-blur-xl">
            <h3 className="text-2xl font-semibold text-white">Achievements</h3>
            <ul className="mt-6 grid gap-3 text-sm leading-6 text-white/68">
              {achievements.map((achievement) => (
                <li key={achievement} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-300" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </MotionReveal>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <MotionReveal className="h-full">
          <div className="h-full rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white">Coursework</h3>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-white/64">
              {[...coursework, ...collegeCoursework].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.06} className="h-full">
          <div className="h-full rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white">
              Responsibilities
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-white/64">
              {responsibilities.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.12} className="h-full">
          <div className="h-full rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white">Interests</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-md border border-emerald-300/15 bg-emerald-300/8 px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-100"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </SectionShell>
  );
}
