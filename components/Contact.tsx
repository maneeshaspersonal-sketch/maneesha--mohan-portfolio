import { profile } from "@/data/portfolio";
import Section from "./Section";

export default function Contact() {
  const link = "underline decoration-slate-400 underline-offset-4 transition-colors hover:text-angular hover:decoration-angular";
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-lg">Open to Angular and full-stack, AI, IT or any Fresher roles in the UAE. {profile.availability}.</p>
      <ul className="mt-6 space-y-2">
        <li>Email: <a className={link} href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li>Phone: <a className={link} href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
        <li>LinkedIn: <a className={link} href={profile.linkedin} target="_blank" rel="noreferrer"> https://www.linkedin.com/in/maneesha-mohan-5166121b8 </a></li>
        <li>Resume: <a className={link} href={profile.resumeUrl} target="_blank" rel="noreferrer">Download PDF</a></li>
      </ul>
      <footer className="mt-16 text-sm text-mute dark:text-slate-400">© {new Date().getFullYear()} {profile.name}</footer>
    </Section>
  );
}
