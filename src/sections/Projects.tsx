"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import { projects, ProjectDomain, ProjectItem } from "@/data/projects";

const domains: Array<"All" | ProjectDomain> = [
  "All",
  "Semantic & Wireless",
  "Edge AI & Vision",
  "IoT & Cyber-Physical",
  "Web & Data",
];

export default function Projects() {
  const [activeDomain, setActiveDomain] = useState<"All" | ProjectDomain>("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesDomain = activeDomain === "All" || p.domain === activeDomain;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.affiliation.toLowerCase().includes(q);
      return matchesDomain && matchesQuery;
    });
  }, [activeDomain, query]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeader
        code="ARCHIVE // SYSTEMS"
        title="Projects & Engineering Systems"
        description="End-to-end builds across semantic wireless communication, LoRa D2D hardware, 5G MEC digital twins, edge computer vision, and full-stack platforms."
      />

      {/* Filter & Search Bar */}
      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {domains.map((domain) => {
            const active = activeDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setActiveDomain(domain)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  active
                    ? "border border-cyan-500/40 bg-cyan-500/15 text-cyan-200"
                    : "border border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200"
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tech, title, lab..."
            className="w-full rounded-lg border border-slate-800 bg-slate-900/80 py-2 pr-3 pl-9 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none"
          />
        </div>
      </div>

      <p className="mt-4 font-mono text-xs text-slate-500">
        Showing {filtered.length} of {projects.length} systems
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-800 bg-[#0B111E]/70 p-10 text-center">
          <p className="font-mono text-sm text-slate-400">
            No projects match that filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveDomain("All");
              setQuery("");
            }}
            className="mt-4 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-mono text-xs text-cyan-300"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
