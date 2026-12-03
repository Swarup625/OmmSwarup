"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ChevronDown, ChevronUp, Compass } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { timelineData } from "@/data/timeline";
import { lifeStories } from "@/data/stories";

export default function Timeline() {
  const [openStory, setOpenStory] = useState<string>(lifeStories[0].id);

  return (
    <section id="timeline" className="mx-auto max-w-5xl space-y-24 px-4 py-16 sm:px-6 md:py-24">
      {/* Vertical Telemetry Timeline */}
      <div>
        <SectionHeader
          code="TIMELINE // 2006–PRESENT"
          title="My Journey So Far"
          description="From living across 17 Indian states and national chess championships to dual degrees at NIT Rourkela & IIT Madras and 5G/AI research labs."
        />

        <div className="relative mt-14 border-l border-slate-800 pl-6 sm:pl-8">
          {timelineData.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              viewport={{ once: true }}
              className="relative pb-14 last:pb-0"
            >
              <span className="absolute top-1.5 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cyan-400 bg-[#06090F] sm:-left-[39px]">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>

              <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-cyan-300">{item.phase}</span>
                  <span className="text-slate-400">{item.year}</span>
                </div>

                <h3 className="mt-2.5 text-xl font-semibold text-slate-50">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.description}
                </p>

                {item.highlights && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Personal Essays & Notes */}
      <div>
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase">
          <Compass className="h-4 w-4" />
          Field Notes & Essays
        </div>
        <h2 className="mt-2 text-2xl font-bold text-slate-50 md:text-3xl">
          Stories Behind the Path
        </h2>

        <div className="mt-6 space-y-4">
          {lifeStories.map((story) => {
            const isOpen = openStory === story.id;
            return (
              <div
                key={story.id}
                className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B111E]/90"
              >
                <button
                  type="button"
                  onClick={() => setOpenStory(isOpen ? "" : story.id)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition hover:bg-slate-900/50"
                >
                  <div>
                    <span className="font-mono text-[11px] text-cyan-300">
                      {story.tag}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-slate-50">
                      {story.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{story.summary}</p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-cyan-300" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-slate-800 px-6 py-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {story.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Open Learning Resources */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/90 p-6">
        <div className="flex items-center gap-2 font-mono text-xs text-emerald-300 uppercase">
          <BookOpen className="h-4 w-4" />
          Open Learning Foundations
        </div>
        <h3 className="mt-2 text-lg font-semibold text-slate-100">
          Self-Study Resources That Shaped My Fundamentals
        </h3>
        <p className="mt-2 text-sm text-slate-300">
          For students preparing independently without traditional coaching, deep
          conceptual open courseware made the biggest difference in my JEE and
          Olympiad foundation: MIT OCW{" "}
          <span className="font-mono text-cyan-300">8.01SC</span> (Mechanics),{" "}
          <span className="font-mono text-cyan-300">8.02</span> (E&M),{" "}
          <span className="font-mono text-cyan-300">18.01SC</span> &{" "}
          <span className="font-mono text-cyan-300">18.02SC</span> (Calculus),
          alongside deep conceptual reading on Wikipedia.
        </p>
      </div>
    </section>
  );
}
