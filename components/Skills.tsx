import { skills } from "@/data/portfolio";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-6 sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group}>
            <dt className="mb-2 font-semibold">{g.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {g.items.map((i) => <span key={i} className="rounded border border-slate-300 px-2.5 py-1 text-sm dark:border-slate-700">{i}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
