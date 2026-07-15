"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Star } from "lucide-react";
import { projects, profile } from "@/lib/data";
import type { GithubRepo } from "@/lib/github";

const gradients = [
  "from-violet/25 to-transparent",
  "from-azure/25 to-transparent",
  "from-cyanic/25 to-transparent",
  "from-violet/20 via-azure/15 to-cyanic/20",
];

export default function Projects({ repos }: { repos: GithubRepo[] }) {
  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const [filter, setFilter] = useState("All");

  const filtered = projects.filter((p) => filter === "All" || p.tech.includes(filter));

  const findRepo = (slug: string) =>
    repos.find((r) => r.name.toLowerCase().includes(slug.split("-")[0]));

  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="font-mono text-sm text-cyanic">05</span>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Projects</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </motion.div>

        <div className="mb-10 flex flex-wrap gap-2">
          {allTech.map((tech) => (
            <button
              key={tech}
              data-cursor-hover
              onClick={() => setFilter(tech)}
              className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                filter === tech
                  ? "border-cyanic/50 bg-cyanic/10 text-cyanic"
                  : "border-white/10 text-mist hover:text-white"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const repo = findRepo(project.repo);
              return (
                <motion.div
                  layout
                  key={project.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group glass glow-border overflow-hidden rounded-2xl"
                >
                  <div
                    className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${
                      gradients[i % gradients.length]
                    } bg-surface`}
                  >
                    <div className="absolute inset-0 grid-overlay opacity-40" />
                    <span className="font-display text-4xl font-semibold text-white/15 transition-transform duration-500 group-hover:scale-110">
                      {project.title
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 3)
                        .join("")}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {project.title}
                      </h3>
                      {repo && repo.stargazers_count > 0 && (
                        <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-mist">
                          <Star size={12} className="text-cyanic" />
                          {repo.stargazers_count}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-mist"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex gap-3">
                      <a
                        href={repo?.html_url ?? `${profile.github}/${project.repo}`}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor-hover
                        className="flex flex-1 items-center justify-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-white transition-colors hover:border-cyanic/50"
                      >
                        <Github size={14} /> Code
                      </a>
                      <a
                        href={repo?.homepage || repo?.html_url || `${profile.github}/${project.repo}`}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor-hover
                        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-azure px-4 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.03]"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
