"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-32"
    >

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
          Featured Projects
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Major projects across AI, IoT and embedded computing.
        </h2>

      </motion.div>

      <div className="mt-20 grid gap-8 md:grid-cols-2">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40 hover:bg-white/[0.05]"
          >

            <h3 className="text-2xl font-semibold">
              {project.title}
            </h3>

            <p className="mt-4 leading-8 text-gray-400">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              {project.tech.map((item, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300"
                >
                  {item}
                </span>
              ))}

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}