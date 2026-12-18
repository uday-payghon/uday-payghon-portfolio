"use client";

import { Check, Zap } from "lucide-react";
import type { ServicePlan } from "@/lib/services";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: ServicePlan;
  mode: "monthly" | "custom";
  onSelect: (serviceTitle: string) => void;
};

export function ServiceCard({ service, mode, onSelect }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1",
        service.popular
          ? "border-cyan-300/45 shadow-[0_0_58px_rgba(34,211,238,0.14)]"
          : "border-white/10 hover:border-emerald-300/40 hover:shadow-[0_0_54px_rgba(110,231,183,0.12)]",
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent opacity-0 transition group-hover:opacity-100" />
      {service.popular && (
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/12 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-cyan-100">
          <Zap className="h-3.5 w-3.5" />
          Most Popular
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-md border border-emerald-300/18 bg-emerald-300/10 text-emerald-300">
          <Icon className="h-6 w-6" />
        </div>
        {service.badge && (
          <span className="rounded-full border border-fuchsia-300/20 bg-fuchsia-300/10 px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-fuchsia-100">
            {service.badge}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
      <p className="mt-3 min-h-24 text-sm leading-7 text-white/62">
        {service.description}
      </p>

      <div className="mt-5 rounded-md border border-white/10 bg-black/26 p-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/40">
          {mode === "monthly" ? "Monthly / milestone style" : "Custom project pricing"}
        </p>
        <p className="mt-2 text-2xl font-semibold text-cyan-200">{service.price}</p>
      </div>

      <ul className="mt-5 flex-1 space-y-3 text-sm text-white/64">
        {service.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onSelect(service.title)}
        className={cn(
          "mt-6 inline-flex h-12 items-center justify-center rounded-md border px-5 font-mono text-sm font-semibold uppercase tracking-[0.16em] transition",
          service.popular
            ? "border-cyan-300/40 bg-cyan-300 text-black hover:bg-white"
            : "border-white/10 bg-white/5 text-white/78 hover:border-emerald-300/50 hover:text-emerald-200",
        )}
      >
        Get This Service
      </button>
    </article>
  );
}
