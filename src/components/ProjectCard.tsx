"use client";

import { ExternalLink, FileText, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { ProjectItem } from "@/data/projects";
import StatusBadge from "@/components/StatusBadge";

interface ProjectCardProps {
  project: ProjectItem;
  onInspect?: (project: ProjectItem) => void;
}

export default function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const statusTone = project.status?.includes("Runner-Up") || project.status?.includes("Patent")
    ? "amber"
    : project.status?.includes("arXiv") || project.status?.includes("IEEE")
    ? "emerald"
    : "cyan";

  return (
    <article
      id={project.id}
      className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111E]/85 p-6 transition duration-200 hover:border-cyan-400/40 hover:bg-[#0F172A]/95"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
            {project.domain}
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            {project.affiliation} · {project.period}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-50 transition group-hover:text-cyan-200">
          {project.title}
        </h3>

        <p className="mt-1 font-mono text-xs text-slate-400">{project.subtitle}</p>

        {project.status && (
          <div className="mt-3">
            <StatusBadge label={project.status} tone={statusTone} />
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          )}
          {project.paperUrl && (
            <a
              href={project.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-emerald-400/50 hover:text-emerald-300"
            >
              <FileText className="h-3.5 w-3.5" />
              Preprint
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        {onInspect && (
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            Architecture & Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </article>
  );
}
