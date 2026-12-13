import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm ${className}`}>
      {children}
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      onClick={onChange}
      aria-label={label}
      aria-pressed={on}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-indigo-500" : "bg-white/15"}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-200 ${on ? "left-[22px]" : "left-0.5"}`}
      />
    </button>
  );
}

export function StatusPill({ status }: { status: "done" | "running" | "awaiting" }) {
  const map = {
    done: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    running: "bg-indigo-500/15 text-indigo-300 border-indigo-400/30",
    awaiting: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  } as const;
  const label = { done: "Done", running: "Working…", awaiting: "Needs you" } as const;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${map[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === "running" ? "bg-indigo-400 pulse-dot" : status === "awaiting" ? "bg-amber-400" : "bg-emerald-400"}`} />
      {label[status]}
    </span>
  );
}

export function GradientText({ children }: { children: ReactNode }) {
  return <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">{children}</span>;
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-lg border border-white/10 bg-black/30 p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
            value === o.value ? "bg-indigo-500 text-white shadow" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
