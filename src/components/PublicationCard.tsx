"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, FileText } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { Publication } from "@/data/publications";
import StatusBadge from "@/components/StatusBadge";

interface PublicationCardProps {
  pub: Publication;
}

export default function PublicationCard({ pub }: PublicationCardProps) {
  const [copied, setCopied] = useState(false);

  const tone =
    pub.status === "Accepted"
      ? "emerald"
      : pub.status === "Preprint"
      ? "cyan"
      : "amber";

  const copyCitation = async () => {
    const citation = `O. Swarup et al., "${pub.title}," ${pub.venue}, ${pub.year}.${
      pub.arxivUrl ? ` ${pub.arxivUrl}` : ""
    }`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      id={pub.id}
      className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6 transition hover:border-cyan-400/40"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusBadge label={pub.status} tone={tone} />
        <span className="font-mono text-xs text-slate-400">{pub.venue}</span>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-50 md:text-xl">
        {pub.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        {pub.summary}
      </p>

      {pub.metrics && (
        <div className="mt-4 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.06] px-3.5 py-2 font-mono text-xs text-cyan-200">
          {pub.metrics}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {pub.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-slate-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
        {pub.arxivUrl && (
          <a
            href={pub.arxivUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            arXiv Abstract
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
        {pub.pdfUrl && (
          <a
            href={pub.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <FileText className="h-3.5 w-3.5" />
            PDF
          </a>
        )}
        {pub.codeUrl && (
          <a
            href={pub.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            Repository
          </a>
        )}
        <button
          type="button"
          onClick={copyCitation}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy Citation
            </>
          )}
        </button>
      </div>
    </article>
  );
}
