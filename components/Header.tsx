import { nav, profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-paper/90 backdrop-blur dark:border-slate-800 dark:bg-night/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="font-semibold">{profile.name}</a>
        <nav className="flex items-center gap-4 text-sm">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hidden text-mute transition-colors hover:text-angular sm:inline dark:text-slate-400">{n.label}</a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
