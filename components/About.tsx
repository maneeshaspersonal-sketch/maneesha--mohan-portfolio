import { awards, profile } from "@/data/portfolio";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-2xl text-lg leading-relaxed">{profile.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {awards.map((a) => (
          <li key={a} className="rounded-full border border-slate-300 px-3 py-1 text-sm dark:border-slate-700">{a}</li>
        ))}
      </ul>
    </Section>
  );
}
