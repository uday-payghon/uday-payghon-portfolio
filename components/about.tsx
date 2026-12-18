import { MotionReveal } from "@/components/motion-reveal";
import { SectionShell } from "@/components/section-shell";
import { skillCategories } from "@/lib/constants";

const stats = [
  { value: "400+", label: "LeetCode" },
  { value: "#1", label: "CTF rank Nashik" },
  { value: "4k+", label: "Mentored" },
];

export function About() {
  return (
    <SectionShell
      id="about"
      eyebrow="About / Skills"
      title="About Uday • Skills & Expertise"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <MotionReveal>
          <div className="flex h-full flex-col justify-between rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-300">
                {"// profile.summary"}
              </p>
              <p className="mt-4 bg-gradient-to-r from-cyan-200 to-emerald-300 bg-clip-text text-lg leading-8 text-transparent">
                I’m a Computer Science student focused on building reliable
                software and securing real-world systems. From contributing to
                Google’s Gemini AI VAPT research and Yatra bug bounty programs
                to shipping Play Store apps and client websites for MSPL,
                MESPL, and RESPL, I combine development speed with a security
                first mindset.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold text-cyan-200 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/48 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <MotionReveal key={category.title} delay={index * 0.05}>
                <div className="group h-full rounded-lg border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06] hover:shadow-[0_0_34px_rgba(34,211,238,0.13)]">
                  <Icon className="h-7 w-7 text-cyan-200 transition group-hover:text-emerald-300" />
                  <p className="mt-5 font-mono text-sm uppercase tracking-[0.2em] text-white">
                    {category.title}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-black/24 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.13em] text-white/68"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
