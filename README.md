# Maneesha Mohan | Portfolio

Suggested repository name: `maneesha-mohan-portfolio`

## Overview
A single-page portfolio for an Angular / full-stack developer (Angular, TypeScript, Java Spring Boot). The hero leads with a version track of the Angular releases (13 to 20) shipped across real projects, followed by featured projects, experience, grouped skills, education and contact details. Light and dark themes are supported. All content comes from the resume and LinkedIn profile; no metrics were invented.


## Tech stack 
Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS 3. No API keys or environment variables.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000. Production build: `npm run build && npm start`.

## Customize
- Intro animation text: edit `LINES` in `components/IntroAvatar.tsx`; photo: replace `public/maneesha.webp`.
- Edit `data/portfolio.ts`: profile, projects, experience, skills, education, links.
- Replace `public/Maneesha_Mohan.pdf` with an updated resume (keep the filename or update `resumeUrl`).
- Colors and fonts: `tailwind.config.ts`. Global styles: `app/globals.css`.
- Layout of each section: `components/`.

## Notes on source data
The resume and LinkedIn list slightly different emails and LinkedIn URLs. The resume email and the LinkedIn PDF's URL are used; change them in `data/portfolio.ts` if needed.

## Structure
```
app/            layout.tsx, page.tsx, globals.css
components/     Header, Hero, About, Projects, Experience, Skills, Education, Contact, Section, ThemeToggle
data/           portfolio.ts (all content)
public/         resume PDF
```
