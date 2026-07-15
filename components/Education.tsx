"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="relative px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-4"
        >
          <span className="font-mono text-sm text-cyanic">02</span>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Education</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </motion.div>

        <div className="relative border-l border-white/10 pl-8">
          {education.map((item, i) => (
            <motion.div
              key={item.school}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative pb-4"
            >
              <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyanic text-ink">
                <GraduationCap size={16} />
              </span>
              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-white">{item.school}</h3>
                  <span className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-cyanic">
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-mist">{item.degree}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
