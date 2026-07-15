"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-4"
        >
          <span className="font-mono text-sm text-cyanic">06</span>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Experience</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </motion.div>

        <div className="relative border-l border-white/10 pl-8">
          {experience.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pb-10 last:pb-0"
            >
              <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full glass-strong text-cyanic">
                <Users size={14} />
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-mist">
                  {item.period}
                </span>
              </div>
              <p className="text-sm text-cyanic/80">{item.org}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
