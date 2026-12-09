import { certifications, education, languages } from "@/data/portfolio";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" title="Education and certifications">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold">{education.degree}</h3>
          <p>{education.school}</p>
          <p className="text-sm text-mute dark:text-slate-400">{education.period}</p>
          <p className="mt-4 text-sm"><span className="font-medium">Languages:</span> {languages}</p>
        </div>
        <ul className="list-disc space-y-1.5 pl-5">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </Section>
  );
}
