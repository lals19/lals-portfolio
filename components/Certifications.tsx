"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-4"
        >
          <span className="font-mono text-sm text-cyanic">04</span>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Certifications</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-1">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass glow-border rounded-2xl p-7"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyanic text-ink">
                  <Award size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{cert.title}</h3>
                  <p className="mt-1 text-sm text-mist">{cert.issuer}</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {cert.topics.map((topic) => (
                      <div key={topic} className="flex items-center gap-2 text-sm text-mist">
                        <CheckCircle2 size={14} className="shrink-0 text-cyanic" />
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
