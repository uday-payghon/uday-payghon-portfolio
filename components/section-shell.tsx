import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  children,
  className,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative z-10 mx-auto w-full max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8 lg:px-10",
        className,
      )}
    >
      <div className="mb-10 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.36em] text-cyan-300">
          {eyebrow}
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
