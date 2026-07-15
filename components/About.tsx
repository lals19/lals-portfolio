"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-4"
        >
          <span className="font-mono text-sm text-cyanic">01</span>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">About Me</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </motion.div>

        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            {profile.about.map((para, i) => (
              <p key={i} className="text-balance leading-relaxed text-mist">
                {para}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass glow-border relative rounded-3xl p-8"
          >
            <div className="grid grid-cols-2 gap-6 text-center">
              {[
                { label: "Based in", value: "Addis Ababa" },
                { label: "Studying", value: "Info. Technology" },
                { label: "Focus", value: "Full Stack Dev" },
                { label: "Status", value: "Open to Interns" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-lg font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-mist">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
