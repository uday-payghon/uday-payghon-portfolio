import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CyberButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
} & ComponentPropsWithoutRef<typeof Link>;

export function CyberButton({
  href,
  children,
  variant = "primary",
  className,
  ...props
}: CyberButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md border px-6 font-mono text-sm font-semibold uppercase tracking-[0.18em] transition duration-300",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300",
        variant === "primary"
          ? "border-cyan-300/70 bg-cyan-300 text-black shadow-[0_0_32px_rgba(34,211,238,0.28)] hover:bg-white"
          : "border-white/15 bg-white/5 text-white hover:border-fuchsia-300/70 hover:bg-fuchsia-300/10 hover:text-fuchsia-100",
        className,
      )}
      {...props}
    >
      <span className="absolute inset-0 translate-x-[-120%] bg-white/45 transition duration-500 group-hover:translate-x-[120%]" />
      <span className="relative">{children}</span>
    </Link>
  );
}
