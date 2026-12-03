import { ArrowUpRight } from "lucide-react";
import { CollaborationProject } from "@/data/collaborations";
import { profile } from "@/data/profile";
import StatusBadge from "@/components/StatusBadge";

interface Props {
  project: CollaborationProject;
}

export default function CollaborationCard({ project }: Props) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6 transition hover:border-cyan-400/40 hover:bg-[#0F172A]/90">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <StatusBadge
            label={project.status}
            tone={project.status === "Open" ? "emerald" : "slate"}
          />
          <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
            {project.domain}
          </span>
        </div>

        <h2 className="mt-4 text-xl font-semibold text-slate-50">
          {project.title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
          <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
            Target Deliverables
          </p>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {project.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-2">
        <a
          href={profile.links.collaborateForm}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Apply to Collaborate
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
