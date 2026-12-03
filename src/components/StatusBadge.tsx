interface StatusBadgeProps {
  label: string;
  tone?: "cyan" | "emerald" | "amber" | "slate";
}

const toneClasses: Record<NonNullable<StatusBadgeProps["tone"]>, string> = {
  cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  amber: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  slate: "border-slate-700 bg-slate-800/70 text-slate-300",
};

const dotClasses: Record<NonNullable<StatusBadgeProps["tone"]>, string> = {
  cyan: "bg-cyan-400",
  emerald: "bg-emerald-400",
  amber: "bg-amber-400",
  slate: "bg-slate-400",
};

export default function StatusBadge({ label, tone = "cyan" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide ${toneClasses[tone]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClasses[tone]}`} />
      {label}
    </span>
  );
}
