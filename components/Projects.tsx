import { otherWork, projects } from "@/data/portfolio";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <article key={p.name} className={`rounded-lg border border-slate-200 p-6 transition-colors hover:border-angular dark:border-slate-800 dark:bg-panel ${i === 0 ? "md:col-span-2" : ""}`}>
            <p className="text-sm text-mute dark:text-slate-400">{p.company}</p>
            <h3 className="mt-1 text-xl font-semibold">{p.name}</h3>
            <p className="mt-3">{p.context}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {p.contribution.map((c) => <li key={c}>{c}</li>)}
            </ul>
            
            <p className="mt-3 text-sm"><span className="font-medium">Outcome:</span> {p.outcome}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => <li key={s} className="rounded bg-slate-200/70 px-2 py-0.5 font-mono text-xs dark:bg-slate-800">{s}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <h3 className="mb-3 mt-10 font-semibold">Also built</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm">{otherWork.map((w) => <li key={w}>{w}</li>)}</ul>
    </Section>
  );
}
