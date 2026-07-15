"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown, FileDown, Send } from "lucide-react";
import { profile } from "@/lib/data";

const roles = [
  "Aspiring Full Stack Developer",
  "Web Developer",
  "Digital Marketer",
  "IT Student",
];

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = deleting ? 35 : 65;

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setWordIndex((i) => i + 1);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

function Particles() {
  const dots = Array.from({ length: 26 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = 2 + ((i * 7) % 5);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const duration = 6 + (i % 6);
        const delay = (i % 5) * 0.6;
        const palette = ["#8b5cf6", "#3b82f6", "#22d3ee"];
        const color = palette[i % palette.length];
        return (
          <span
            key={i}
            className="absolute rounded-full opacity-40 animate-float-slow"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              background: color,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              filter: "blur(0.5px)",
            }}
          />
        );
      })}
    </div>
  );
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28"
    >
      <div className="absolute inset-0 bg-aurora" />
      <div className="absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
      <Particles />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs text-cyanic"
        >
          Hi, I&apos;m Lals <span className="animate-blink">👋</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          <span className="text-white">{profile.name}</span>
          <br />
          <span className="text-gradient bg-[length:200%_auto] animate-gradient-x">
            builds for the web.
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 flex h-7 items-center justify-center font-mono text-base text-mist sm:text-lg"
        >
          <span className="text-white/80">{typed}</span>
          <span className="ml-1 inline-block h-5 w-[2px] animate-blink bg-cyanic" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-sm leading-relaxed text-mist sm:text-base"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            data-cursor-hover
            className="glow-border rounded-full bg-gradient-to-r from-violet to-azure px-6 py-3 text-sm font-medium text-white shadow-[0_0_30px_-8px_rgba(139,92,246,0.7)] transition-transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="/Lals_Bisrat_Tibebu_CV.pdf"
           download
            data-cursor-hover
            className="flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-white transition-colors hover:border-cyanic/50"
          >
            <FileDown size={16} /> Download CV
          </a>
          <a
            href="#contact"
            data-cursor-hover
            className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-mist transition-colors hover:text-white"
          >
            <Send size={16} /> Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {[
            { icon: Github, href: profile.github, label: "GitHub" },
            { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              data-cursor-hover
              className="flex h-11 w-11 items-center justify-center rounded-full glass text-mist transition-all hover:-translate-y-1 hover:text-cyanic hover:border-cyanic/40"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        data-cursor-hover
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-mist"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
