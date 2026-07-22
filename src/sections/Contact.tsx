"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-6 py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
          Contact
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Let's build something meaningful.
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-400">
          I'm always interested in research opportunities, collaborations,
          intelligent systems engineering and innovative technology projects.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">

          <a
            href="https://github.com/Swarup625"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 px-6 py-3 transition hover:border-cyan-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/omm-swarup-211987201/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 px-6 py-3 transition hover:border-cyan-400"
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 px-6 py-3 transition hover:border-cyan-400"
          >
            Resume
          </a>

        </div>
      </motion.div>

      {/* Contact Form */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-28"
      >
        <h3 className="text-center text-3xl font-bold">
          Contact Form
        </h3>

        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">
          Have a project, internship opportunity, research collaboration, or
          just want to connect? Fill out the form below and I'll get back to
          you as soon as possible.
        </p>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSemooktdF3s1Rh3n1GdWES63_YFQwHc_Mx78EviOdhncKITZQ/viewform?usp=dialog"
            width="100%"
            height="1000"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
          >
            Loading...
          </iframe>
        </div>
      </motion.div>
    </section>
  );
}