"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("lals-theme");
    const prefersLight = stored === "light";
    setLight(prefersLight);
    document.documentElement.classList.toggle("light", prefersLight);
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("lals-theme", next ? "light" : "dark");
  };

  return (
    <button
      data-cursor-hover
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex h-9 w-9 items-center justify-center rounded-full glass text-mist transition-colors hover:text-cyanic"
    >
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
