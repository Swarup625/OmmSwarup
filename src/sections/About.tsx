"use client";

import { useState } from "react";
import { Award, ExternalLink, GraduationCap, Languages, Layers, Users } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { honors, HonorCategory } from "@/data/honors";

const honorCategories: Array<"All" | HonorCategory> = [
  "All",
  "Hackathons & National Showcases",
  "Olympiads & STEM Competitions",
  "Sports & Leadership",
];

export default function About() {
  const [honorFilter, setHonorFilter] = useState<"All" | HonorCategory>("All");

  const filteredHonors =
    honorFilter === "All"
      ? honors
      : honors.filter((h) => h.category === honorFilter);

  return (
    <section id="about" className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 md:py-24">
      {/* Intro */}
      <div>
        <SectionHeader
          code="PROFILE // ABOUT"
          title="Building at the intersection of hardware instrumentation and intelligent models."
          description={profile.summary}
        />

        {/* Test Scores + Languages */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
              <GraduationCap className="h-4 w-4" />
              Competitive Exam Benchmarks
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {profile.testScores.map((t) => (
                <div
                  key={t.exam}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5"
                >
                  <p className="font-mono text-[11px] text-slate-400">{t.exam}</p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-50">
                    {t.score}
                  </p>
                  <p className="font-mono text-[11px] text-cyan-300">{t.rank}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
              <Languages className="h-4 w-4" />
              Languages
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {profile.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2"
                >
                  <p className="text-sm font-medium text-slate-100">{lang.name}</p>
                  <p className="font-mono text-[10px] text-slate-400">{lang.level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education */}
      <div>
        <h2 className="text-2xl font-bold text-slate-50 md:text-3xl">
          Dual-Degree Education
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {profile.education.map((edu) => (
            <div
              key={edu.institution}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-cyan-300">
                  <span>{edu.period}</span>
                  {edu.rollNo && <span className="text-slate-500">{edu.rollNo}</span>}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-slate-50">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{edu.degree}</p>
                <p className="mt-3 inline-block rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                  {edu.grade}
                </p>
              </div>
              {edu.highlights && (
                <ul className="mt-4 space-y-1.5 border-t border-slate-800 pt-4 text-xs text-slate-400">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Technical Skills */}
      <div>
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
          <Layers className="h-4 w-4" />
          Technical Skills Matrix
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-5"
            >
              <span className="font-mono text-[11px] text-cyan-300">{cat.code}</span>
              <h3 className="mt-1.5 text-base font-semibold text-slate-100">
                {cat.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Honors & Recognition */}
      <div id="honors">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-amber-400 uppercase">
              <Award className="h-4 w-4" />
              Honors, Olympiads & Credentials
            </div>
            <h2 className="mt-2 text-2xl font-bold text-slate-50 md:text-3xl">
              Recognition & Verified Merit Certificates
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {honorCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setHonorFilter(cat)}
                className={`rounded-lg px-3 py-1.5 font-mono text-[11px] transition ${
                  honorFilter === cat
                    ? "border border-cyan-500/40 bg-cyan-500/15 text-cyan-200"
                    : "border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHonors.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-amber-300">{item.highlight || item.category}</span>
                  <span className="text-slate-500">{item.date}</span>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400">{item.issuer}</p>
              </div>
              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300 hover:text-cyan-200"
                >
                  Verify Credential
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Campus & Technical Communities */}
      <div>
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
          <Users className="h-4 w-4" />
          Campus & Technical Communities
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.clubs.map((club) => (
            <div
              key={club.org}
              className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-5"
            >
              <p className="font-mono text-[11px] text-cyan-300">{club.role}</p>
              <h3 className="mt-1.5 text-sm font-semibold text-slate-100">
                {club.org}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                {club.period}
              </p>
              {club.note && (
                <p className="mt-2 text-xs text-slate-400">{club.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
