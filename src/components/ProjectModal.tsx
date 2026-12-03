"use client";

import { FileText, X } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { ProjectItem } from "@/data/projects";
import StatusBadge from "@/components/StatusBadge";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  const statusTone =
    project.status?.includes("Runner-Up") || project.status?.includes("Patent")
      ? "amber"
      : project.status?.includes("arXiv") || project.status?.includes("IEEE")
      ? "emerald"
      : "cyan";

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B111E] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-cyan-300 uppercase">
              {project.domain} · {project.affiliation}
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-50">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {project.subtitle} · {project.period}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {project.status && (
          <div className="mt-4">
            <StatusBadge label={project.status} tone={statusTone} />
          </div>
        )}

        <p className="mt-5 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        <div className="mt-6">
          <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
            Key Engineering Outcomes
          </p>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.paperUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 font-mono text-xs font-semibold text-slate-950 hover:bg-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" />
                View on GitHub
              </a>
            )}
            {project.paperUrl && (
              <a
                href={project.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400"
              >
                <FileText className="h-4 w-4" />
                Read Preprint
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
