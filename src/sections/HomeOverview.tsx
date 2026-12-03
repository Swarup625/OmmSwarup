"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Cpu, Layers, Sparkles } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import PublicationCard from "@/components/PublicationCard";
import { projects, ProjectItem } from "@/data/projects";
import { publications } from "@/data/publications";
import { skillCategories } from "@/data/skills";
import { honors } from "@/data/honors";
import { researchExperience } from "@/data/research";

export default function HomeOverview() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProjects = projects.filter((p) => p.featured);
  const spotlightPubs = publications.slice(0, 3);
  const topHonors = honors.slice(0, 4);

  return (
    <div className="space-y-24 pb-24">
      {/* 01 // National Recognition & Highlights */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code="RECOGNITION // 01"
          title="National Showcases & Academic Distinctions"
          description="From India Mobile Congress 2026 national 5G podiums to international physics and mathematics olympiads."
          actionLabel="All Honors & Credentials"
          actionHref="/about#honors"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topHonors.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-5 transition hover:border-cyan-400/40"
            >
              <div className="flex items-center justify-between gap-2">
                <Award className="h-4 w-4 text-amber-400" />
                <span className="font-mono text-[11px] text-slate-500">
                  {item.date}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-semibold leading-snug text-slate-100">
                {item.title}
              </h3>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-400">
                {item.issuer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 // Featured Systems & Projects */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code="SYSTEMS // 02"
          title="Featured Engineering & AI Projects"
          description="Selected cyber-physical, semantic communication, and post-prediction reliability systems built across NIT Rourkela, IIT Bhubaneswar, and IIT Madras."
          actionLabel={`View All ${projects.length} Projects`}
          actionHref="/projects"
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </section>

      {/* 03 // Research & Publications Snapshot */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code="RESEARCH // 03"
          title="Research Pipeline & Publications"
          description="Investigating semantic wireless communications, LoRaWAN D2D cooperation, 5G edge intelligence, and quantum fidelity kernels."
          actionLabel="Full Research Hub"
          actionHref="/research"
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {researchExperience.slice(0, 3).map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-5"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-cyan-300 uppercase">{exp.type}</span>
                  <span className="text-slate-500">{exp.period}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-100">
                  {exp.role}
                </h3>
                <p className="text-xs text-slate-400">
                  {exp.lab} · {exp.institution}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {exp.focusTitle}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-7">
            {spotlightPubs.map((pub) => (
              <PublicationCard key={pub.id} pub={pub} />
            ))}
          </div>
        </div>
      </section>

      {/* 04 // Technical Stack Matrix */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          code="STACK // 04"
          title="Hardware, Communication & AI Stack"
          description="Full-stack capability spanning microcontroller buses and RF transceivers to PyTorch deep learning and cloud dashboards."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-cyan-300">
                  {cat.code}
                </span>
                <Layers className="h-3.5 w-3.5 text-slate-500" />
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-100">
                {cat.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 // Collaborate & Contact CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-[#0B111E] via-[#0E1729] to-[#08131E] p-8 md:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Open for Research & Collaborations
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50">
                Building something in Wireless AI, IoT, or Edge Systems?
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Explore open collaborative projects in distributed LoRaWAN OS,
                semantic digital twins, and quantum RF classification — or reach
                out directly for research internships and engineering roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/collaborate"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-mono text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Cpu className="h-4 w-4" />
                Open Collaborations
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 font-mono text-xs font-medium text-slate-100 transition hover:border-cyan-400"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
