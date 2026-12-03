"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Search, FileText } from "lucide-react";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
  { href: "/journey", label: "Journey" },
  { href: "/collaborate", label: "Collaborate" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-slate-800/80 bg-[#06090F]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300 transition group-hover:border-cyan-400">
            OS
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tight text-slate-100">
              Omm Swarup
            </span>
            <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              NITR · IITM Lab
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                    : "border border-transparent text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-mono text-[11px] text-slate-400 transition hover:border-cyan-500/40 hover:text-slate-200 sm:inline-flex"
            aria-label="Open quick jump palette"
          >
            <Search className="h-3.5 w-3.5 text-cyan-400" />
            <span>Jump</span>
            <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
              Ctrl K
            </kbd>
          </button>

          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20 sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-cyan-500/40 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#06090F]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "border border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                      : "text-slate-300 hover:bg-slate-800/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 flex gap-2 border-t border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCommandPalette();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300"
              >
                <Search className="h-3.5 w-3.5 text-cyan-400" />
                Quick Search
              </button>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 font-mono text-xs text-cyan-300"
              >
                <FileText className="h-3.5 w-3.5" />
                View CV
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
