import { experience } from "@/data/portfolio";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-8 border-l border-slate-300 pl-6 dark:border-slate-700">
        {experience.map((e) => (
          <li key={e.company} className="relative">
            <span className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-angular" />
            <h3 className="text-lg font-semibold">{e.role} · {e.company}</h3>
            <p className="text-sm text-mute dark:text-slate-400">{e.period} · {e.place}</p>
            {e.points.length > 0 && (
               <ul className="mt-3 list-disc space-y-1.5 pl-5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
