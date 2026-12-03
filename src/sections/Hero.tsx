"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  FileText,
  Radio,
  Sparkles,
  Trophy,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";

export default function Hero() {
  const acceptedCount = publications.filter((p) => p.status === "Accepted").length;
  const preprintCount = publications.filter((p) => p.status === "Preprint").length;
  const reviewCount = publications.filter((p) => p.status === "Under Review").length;

  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 md:pt-20 md:pb-28">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Core Identity */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/[0.07] px-3.5 py-1.5 font-mono text-xs text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>NIT Rourkela (B.Tech. EIE)</span>
            <span className="text-slate-500">·</span>
            <span>IIT Madras (B.S. Data Science)</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Omm Swarup
          </h1>

          <p className="mt-4 font-display text-xl font-medium text-cyan-300 sm:text-2xl">
            {profile.role}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.shortBio}
          </p>

          {/* Research Focus Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {profile.researchInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {interest}
              </span>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-mono text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Explore Projects ({projects.length})
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/research"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 font-mono text-xs font-medium text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-300"
            >
              Publications ({publications.length})
            </Link>

            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <FileText className="h-3.5 w-3.5 text-cyan-400" />
              Resume PDF
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <span className="text-slate-700">/</span>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <span className="text-slate-700">/</span>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan-300"
            >
              Google Scholar
            </a>
            <span className="text-slate-700">/</span>
            <a
              href={profile.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan-300"
            >
              ORCID
            </a>
            <span className="text-slate-700">/</span>
            <Link href="/contact" className="transition hover:text-cyan-300">
              {profile.email}
            </Link>
          </div>
        </motion.div>

        {/* Right: Lab Telemetry Bento Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-[11px] text-slate-400">
              <span className="flex items-center gap-2 text-cyan-300">
                <Radio className="h-3.5 w-3.5" />
                LAB TELEMETRY // 2026
              </span>
              <span>ROURKELA · CHENNAI</span>
            </div>

            {/* Dual Degree Metrics */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  NIT Rourkela
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-50">
                  9.35<span className="text-sm font-normal text-slate-400">/10</span>
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-cyan-300">
                  B.Tech. EIE
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  IIT Madras
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-50">
                  8.35<span className="text-sm font-normal text-slate-400">/10</span>
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-cyan-300">
                  B.S. Data Science
                </p>
              </div>
            </div>

            {/* Active Milestones */}
            <div className="mt-4 space-y-2.5">
              <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-3">
                <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-xs font-semibold text-slate-100">
                    1st Runner-Up — DoT 5G Innovation Hackathon
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    IMC 2026 · Team GuardNet · Top 10 of 100 5G Labs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-xs font-semibold text-slate-100">
                    {acceptedCount} Accepted IEEE · {preprintCount} arXiv Preprints · {reviewCount} Under Review
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    IEEE NICE-TEAS 2026 · IEEE Comm. Letters · IEEE TII · CVPR 2027
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs font-semibold text-slate-100">
                    IIT Bhubaneswar & NIT Rourkela Research Labs
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    LoRa SX1262 D2D · 5G MEC · Semantic & Quantum ML
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
