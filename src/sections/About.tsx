"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-6 py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
          About Me
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Building at the intersection of AI, electronics and intelligent systems.
        </h2>

        <div className="mt-10 space-y-6 text-lg leading-8 text-gray-400">

          <p>
            I am currently pursuing the BS in Data Science and Applications at IIT Madras,
            and B.Tech in Electronics and Instrumentation Engineering at NIT Rourkela
            with strong interests in AI, embedded systems, robotics and intelligent sensing systems.
          </p>

          <p>
            My work focuses on building real-world systems that combine software with hardware —
            from computer vision applications to IoT architectures and wireless communication systems.
          </p>

          <p>

          </p>

        </div>

      </motion.div>
    </section>
  );
}