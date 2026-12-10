import { profile } from "@/data/portfolio";
import Section from "./Section"; 
import { FaLinkedin } from "react-icons/fa";


export default function Contact() {
  const link = "underline decoration-slate-400 underline-offset-4 transition-colors hover:text-angular hover:decoration-angular";
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-lg">Open to Angular and full-stack, AI, IT or any Fresher roles in the UAE. {profile.availability}.</p>
      <ul className="mt-6 space-y-2">
        <li>Email: <a className={link} href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li>
  <a
    href="https://www.linkedin.com/in/maneesha-mohan-5166121b8"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Maneesha Mohan on LinkedIn"
    style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
  >
    <FaLinkedin size={18} color="#0A66C2" />
    Maneesha Mohan
  </a>
</li>
        </ul>
      <footer className="mt-16 text-sm text-mute dark:text-slate-400">© {new Date().getFullYear()} {profile.name}</footer>
    </Section>
  );
}
