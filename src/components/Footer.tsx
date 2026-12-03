import Link from "next/link";
import { Mail, FileText, MapPin, GraduationCap } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#06090F]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span className="font-display text-base font-semibold text-slate-100">
                {profile.name}
              </span>
              <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                NITR · IITM
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-slate-500" />
              {profile.location} · Wireless & Semantic Comm · Edge AI · Quantum ML
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Scholar
            </a>
            <a
              href={profile.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              ORCID
            </a>
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20"
            >
              <FileText className="h-3.5 w-3.5" />
              CV
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-800/70 pt-6 font-mono text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Omm Swarup. Engineered with Next.js & Tailwind CSS.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="hover:text-slate-300">
              /projects
            </Link>
            <Link href="/research" className="hover:text-slate-300">
              /research
            </Link>
            <Link href="/about" className="hover:text-slate-300">
              /about
            </Link>
            <Link href="/journey" className="hover:text-slate-300">
              /journey
            </Link>
            <Link href="/collaborate" className="hover:text-slate-300">
              /collaborate
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              /contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
