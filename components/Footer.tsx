"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="font-mono text-xs text-mist">
          © 2026 {profile.brand}. All Rights Reserved.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            data-cursor-hover
            className="flex h-9 w-9 items-center justify-center rounded-full glass text-mist transition-colors hover:text-cyanic"
          >
            <Github size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            data-cursor-hover
            className="flex h-9 w-9 items-center justify-center rounded-full glass text-mist transition-colors hover:text-cyanic"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            data-cursor-hover
            className="flex h-9 w-9 items-center justify-center rounded-full glass text-mist transition-colors hover:text-cyanic"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
