"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    setDark(next);
  };
  return (
    <button onClick={toggle} aria-label="Toggle dark mode"
      className="rounded-md border border-slate-300 px-3 py-1 text-sm transition-colors hover:border-angular dark:border-slate-700">
      {dark ? "Light" : "Dark"}
    </button>
  );
}
