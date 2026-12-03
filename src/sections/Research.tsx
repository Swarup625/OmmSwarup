"use client";

import { useMemo, useState } from "react";
import { Cpu, FlaskConical } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import PublicationCard from "@/components/PublicationCard";
import { profile } from "@/data/profile";
import { publications, PublicationStatus } from "@/data/publications";
import { researchExperience } from "@/data/research";

const statusFilters: Array<"All" | PublicationStatus> = [
  "All",
  "Accepted",
  "Preprint",
  "Under Review",
];

export default function Research() {
  const [statusFilter, setStatusFilter] = useState<"All" | PublicationStatus>("All");

  const filteredPubs = useMemo(() => {
    if (statusFilter === "All") return publications;
    return publications.filter((p) => p.status === statusFilter);
  }, [statusFilter]);

  return (
    <section className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 md:py-24">
      {/* Header & Interests */}
      <div>
        <SectionHeader
          code="RESEARCH // LABS & PAPERS"
          title="Wireless AI, Semantic Communication & Cyber-Physical Systems"
          description="Bridging embedded RF/IoT hardware with task-oriented machine learning, reliability calibration, and quantum fidelity kernels."
        />

        <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
            <FlaskConical className="h-4 w-4" />
            Core Research Interests
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.researchInterests.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Research Experience & Internships */}
      <div>
        <div className="mb-6 flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-300 uppercase">
          <Cpu className="h-4 w-4" />
          Research Experience & Lab Appointments
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {researchExperience.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6 transition hover:border-cyan-400/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-cyan-300 uppercase">
                  {exp.type}
                </span>
                <span className="text-slate-400">{exp.period}</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-slate-50">
                {exp.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {exp.institution}
              </p>
              <p className="font-mono text-xs text-slate-400">
                {exp.lab} · {exp.location}
              </p>

              <p className="mt-4 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200">
                Focus: {exp.focusTitle}
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Publications & Manuscripts */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
              MANUSCRIPTS // {publications.length} TOTAL
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-50 md:text-3xl">
              Publications, Preprints & Submissions
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {statusFilters.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? "border border-cyan-500/40 bg-cyan-500/15 text-cyan-200"
                      : "border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-5">
          {filteredPubs.map((pub) => (
            <PublicationCard key={pub.id} pub={pub} />
          ))}
        </div>
      </div>
    </section>
  );
}
