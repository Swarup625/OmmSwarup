"use client";

import { motion } from "framer-motion";

export default function Research() {
  return (
    <section
      className="mx-auto max-w-6xl px-6 py-32"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
          Research
        </p>

        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          Exploring intersection of AI/ML and IoT.
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          My research focuses on developing practical intelligent systems that
          combine embedded hardware, artificial intelligence, IoT and wireless
          communication to solve real-world engineering problems.
        </p>
      </motion.div>

      {/* Research Internships */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16 space-y-8"
      >
        {/* IIT Bhubaneswar */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40 hover:bg-white/[0.05]">

          <p className="text-sm uppercase tracking-[0.25em] text-cyan-400">
            Summer Research Internship
          </p>

          <h3 className="mt-3 text-3xl font-semibold">
            Indian Institute of Technology Bhubaneswar
          </h3>

          <p className="mt-2 text-gray-500">
            May 2026 – July 2026
          </p>

          <h4 className="mt-8 text-xl font-semibold">
            LoRa-Based Device-to-Device Communication & Semantic Image Transmission
          </h4>

          <p className="mt-5 leading-8 text-gray-400">
            Designed and implemented a distributed LoRa communication framework
            for reliable image transmission using Raspberry Pi devices. The
            project explored cooperative forwarding, fountain coding and
            semantic communication techniques to improve communication
            efficiency in resource-constrained wireless networks. Performance
            was evaluated through extensive real-world experiments under
            different network conditions.
          </p>

        </div>

        {/* NIT Rourkela */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40 hover:bg-white/[0.05]">

          <p className="text-sm uppercase tracking-[0.25em] text-cyan-400">
            Winter Research Internship
          </p>

          <h3 className="mt-3 text-3xl font-semibold">
            National Institute of Technology Rourkela
          </h3>

          <p className="mt-2 text-gray-500">
            December 2025
          </p>

          <h4 className="mt-8 text-xl font-semibold">
            Integration of IoT Applications to 5G Private Network
          </h4>

          <p className="mt-5 leading-8 text-gray-400">
            Successfully completed the Winter Internship Program in the
            Department of Electronics and Communication Engineering. Worked on
            integrating IoT applications with a 5G private network,
            understanding device connectivity, edge communication and
            next-generation wireless technologies for industrial IoT systems.
          </p>

        </div>
      </motion.div>

      {/* Interests */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16 grid gap-8 md:grid-cols-2"
      >
        {/* Interests */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">

          <h3 className="text-2xl font-semibold">
            Research Interests
          </h3>

          <ul className="mt-6 space-y-4 text-gray-400">

            <li>• Artificial Intelligence & Machine Learning</li>
            <li>• Embedded AI Systems</li>
            <li>• Internet of Things (IoT)</li>
            <li>• Wireless Communication Systems</li>
            <li>• Edge Computing</li>
            <li>• Computer Vision</li>
            <li>• Robotics & Intelligent Systems</li>

          </ul>

        </div>

        {/* Direction */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">

          <h3 className="text-2xl font-semibold">
            Current Research Direction
          </h3>

          <p className="mt-6 leading-8 text-gray-400">
            I am interested in building scalable intelligent cyber-physical
            systems by combining AI, embedded hardware and wireless
            communication. My current work focuses on distributed IoT networks,
            edge intelligence, semantic communication, computer vision and
            real-world AI applications that bridge software with physical
            infrastructure.
          </p>

        </div>

      </motion.div>
    </section>
  );
}