"use client";

import Link from "next/link";
import { motion } from "framer-motion";



export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400"
      >
        IIT Madras • NIT Rourkela 
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold tracking-tight"
      >
        Omm Swarup
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 max-w-2xl text-lg md:text-2xl text-gray-400"
      >
        Student Developer & Researcher
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 max-w-3xl text-gray-500"
      >
        AI • Embedded Systems • Computer Vision • Data Science • Research
      </motion.p>

      <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="mt-10 flex flex-wrap justify-center gap-4"
    >
      <Link
        href="/projects"
        className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-gray-200"
      >
        View Projects
      </Link>

      <Link
        href="/contact"
        className="rounded-full border border-gray-700 px-6 py-3 transition hover:border-white"
      > 
        Contact Me
      </Link>
    </motion.div>

    </section>
  );
}