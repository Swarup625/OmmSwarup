import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeaderProps {
  code: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function SectionHeader({
  code,
  title,
  description,
  actionLabel,
  actionHref,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-cyan-500/20 bg-cyan-500/[0.06] px-2.5 py-1 font-mono text-xs tracking-wider text-cyan-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          {code}
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-50 md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-slate-400 md:text-lg">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
        >
          {actionLabel}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </div>
  );
}
