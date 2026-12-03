"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  FolderGit2,
  BookOpen,
  Compass,
} from "lucide-react";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";

interface PaletteItem {
  id: string;
  label: string;
  subtitle: string;
  group: "Pages" | "Projects" | "Publications";
  href: string;
  external?: boolean;
}

const pageItems: PaletteItem[] = [
  { id: "p-home", label: "Overview", subtitle: "Home & Lab Telemetry", group: "Pages", href: "/" },
  { id: "p-projects", label: "Projects", subtitle: "13 Engineering & AI Systems", group: "Pages", href: "/projects" },
  { id: "p-research", label: "Research & Publications", subtitle: "Internships, IEEE, arXiv & Submissions", group: "Pages", href: "/research" },
  { id: "p-about", label: "About & Honors", subtitle: "Education, Skills & Olympiads", group: "Pages", href: "/about" },
  { id: "p-journey", label: "Journey & Essays", subtitle: "Timeline, JEE & Life Stories", group: "Pages", href: "/journey" },
  { id: "p-collab", label: "Collaborate", subtitle: "Open Research & Hardware Projects", group: "Pages", href: "/collaborate" },
  { id: "p-contact", label: "Contact", subtitle: "Direct Channels & Inquiry Form", group: "Pages", href: "/contact" },
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const allItems = useMemo<PaletteItem[]>(() => {
    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      subtitle: `${p.domain} · ${p.affiliation}`,
      group: "Projects",
      href: `/projects#${p.id}`,
    }));
    const pubItems: PaletteItem[] = publications.map((pub) => ({
      id: `pub-${pub.id}`,
      label: pub.title,
      subtitle: `${pub.status} · ${pub.venue}`,
      group: "Publications",
      href: pub.arxivUrl || `/research#${pub.id}`,
      external: Boolean(pub.arxivUrl),
    }));
    return [...pageItems, ...projectItems, ...pubItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  if (!open) return null;

  const handleSelect = (item: PaletteItem) => {
    setOpen(false);
    setQuery("");
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B111E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-cyan-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, papers, or skills..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center font-mono text-xs text-slate-500">
              No matching entries found.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon =
                item.group === "Projects"
                  ? FolderGit2
                  : item.group === "Publications"
                  ? BookOpen
                  : Compass;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-800/70"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-100">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        {item.group} · {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 bg-[#06090F]/70 px-4 py-2 font-mono text-[11px] text-slate-500">
          <span>Click any item to navigate</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
