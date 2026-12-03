"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("Research Collaboration");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio · ${topic}] From ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeader
        code="CONNECT // CONTACT"
        title="Let's Build Something Meaningful"
        description="Open to research collaborations, summer/winter internships, systems engineering roles, and technical discussions across AI, IoT, and wireless communications."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6">
            <p className="font-mono text-xs text-cyan-300 uppercase">
              Direct Email
            </p>
            <p className="mt-2 font-mono text-sm text-slate-100 break-all">
              {profile.email}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-cyan-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-2 font-mono text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Mail className="h-3.5 w-3.5" />
                Open Mail Client
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6 space-y-3">
            <p className="font-mono text-xs text-cyan-300 uppercase">
              Profiles & Documents
            </p>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
            >
              <span className="flex items-center gap-2.5">
                <GitHubIcon className="h-4 w-4 text-cyan-300" />
                GitHub (@Swarup625)
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
            >
              <span className="flex items-center gap-2.5">
                <LinkedInIcon className="h-4 w-4 text-cyan-300" />
                LinkedIn Profile
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
            >
              <span className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-cyan-300" />
                Google Scholar
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
            <a
              href={profile.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
            >
              <span className="flex items-center gap-2.5 font-mono text-xs">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-emerald-400/60 text-[9px] font-bold text-emerald-300">
                  iD
                </span>
                ORCID (0009-0004-1753-5017)
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50"
            >
              <span className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-emerald-400" />
                Curriculum Vitae (PDF)
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 px-5 py-4 font-mono text-xs text-slate-400">
            <MapPin className="h-4 w-4 text-cyan-400" />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Native Dark-Mode Inquiry Composer */}
        <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-cyan-300 uppercase">
                Send a Message
              </p>
              <h3 className="mt-1 text-xl font-semibold text-slate-50">
                Direct Inquiry Form
              </h3>
            </div>
            <a
              href={profile.links.contactForm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/50"
            >
              Google Form Alternative
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-400">
                  Your Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. / Alex..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-400">
                  Your Email
                </label>
                <input
                  required
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-400">
                Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              >
                <option>Research Collaboration</option>
                <option>Internship / Engineering Role</option>
                <option>Project or Paper Question</option>
                <option>General Inquiry</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-400">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief overview of your project, lab, or inquiry..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-mono text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Send className="h-3.5 w-3.5" />
                Compose & Send Email
              </button>
              {sentNotice && (
                <span className="font-mono text-xs text-emerald-300">
                  Mail draft opened — or submit via Google Form above.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
