"use client";

import { motion } from "framer-motion";
import { timelineData } from "@/data/timeline";

export default function Timeline() {
  return (
    <section
      className="relative mx-auto max-w-5xl px-6 py-32"
      id="timeline"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
          Journey
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          My Journey so Far
        </h2>

      </motion.div>

      <div className="relative mt-20 border-l border-white/10">

        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative ml-6 pb-20"
          >

            <div className="absolute -left-[31px] top-2 h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]" />

            <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">
              {item.year}
            </p>

            <h3 className="mt-2 text-2xl font-semibold">
              {item.title}
            </h3>

            <p className="mt-4 text-lg leading-8 text-gray-400">
              {item.description}
            </p>

          </motion.div>
        ))}

      </div>
    </section>
  );
}