import { angularTrack, profile } from "@/data/portfolio";
import IntroAvatar from "./IntroAvatar";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-12 pt-12 sm:px-8 sm:pt-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="hero-in order-2 md:order-1">
          <p className="font-mono text-sm text-mute dark:text-slate-400">{profile.title} · {profile.location}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {profile.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-mute dark:text-slate-300">{profile.availability}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-angular px-5 py-2.5 font-medium text-white transition-opacity hover:opacity-90">View projects</a>
            <a href="#contact" className="rounded-md border border-slate-300 px-5 py-2.5 font-medium transition-colors hover:border-angular dark:border-slate-700">Contact me</a>
          </div>
        </div>
        <div className="order-1 md:order-2"><IntroAvatar /></div>
      </div>

      {/* Version track: real Angular versions used across projects */}
      <ol aria-label="Angular versions shipped" className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-5 dark:border-slate-800 dark:bg-slate-800">
        {angularTrack.map((v) => (
          <li key={v.version} className="bg-paper p-4 dark:bg-panel">
            <div className="font-mono text-2xl font-semibold text-angular">v{v.version}</div>
            <div className="mt-1 text-sm text-mute dark:text-slate-400">{v.note}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
