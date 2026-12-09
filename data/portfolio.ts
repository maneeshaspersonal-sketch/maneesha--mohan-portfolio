// All portfolio content lives here. Edit this file to customize the site.
// Content is sourced only from the resume and LinkedIn profile.

export const profile = {
  name: "Maneesha Mohan",
  title: "Angular Developer · Full-Stack (Spring Boot)",
  tagline: "Angular engineer with 5+ years building enterprise web apps, from Angular 13 through 20.",
  summary:
    "I build responsive, maintainable Angular frontends for insurance, government, AI and e-commerce products, and I work across the stack with Java Spring Boot. At TCS I served as Assistant Lead, mentoring 6 junior developers.",
  location: "Abu Dhabi, UAE",
  availability: "Available immediately · UAE spouse visa (resident in Abu Dhabi)",
  email: "maneeshaspersonal@gmail.com",
  phone: "+971 54 761 7470",
  linkedin: "https://www.linkedin.com/in/maneeshamohan-5166121b8",
  resumeUrl: "/Maneesha_Mohan.pdf" // place your resume PDF in /public with this name
};

// Real Angular versions used per project; drives the version track in the hero.
export const angularTrack = [
  { version: "13", note: "Invoicing UI, B2B e-commerce" },
  { version: "14", note: "Visa processing UI" },
  { version: "16", note: "GenAI extraction UI" },
  { version: "17", note: "Provider portal; CCMS start" },
  { version: "20", note: "CCMS upgrade (17 → 20)" }
];

export const projects = [
  {
    name: "CCMS – Cruise Control Management System",
    company: "Tata Consultancy Services",
    context: "A management system used to track and monitor processes.",
    contribution: [
      "Built the Angular frontend and integrated it with microservices-based REST APIs.",
      "Managed application state with NgRx and RxJS.",
      "Upgraded the application from Angular 17 to Angular 20.",
      "Wrote unit tests (Jasmine, Karma, Jest) and shipped through CI/CD pipelines."
    ],
    stack: ["Angular 17→20", "TypeScript", "NgRx", "RxJS", "Jest", "CI/CD"],
    outcome: "Delivered in an Agile team and kept current on the latest Angular release."
  },
  {
    name: "VISAPP-AVITS – US Government Visa Processing",
    company: "Bourntec Solutions",
    context: "Visa processing workflows that needed a flexible, rule-driven interface.",
    contribution: [
      "Developed a dynamic, rule-based web UI engine for visa processing workflows."
    ],
    stack: ["Angular 14", "TypeScript", "REST APIs"],
    outcome: "Delivered a configurable UI engine for government workflows."
  },
  {
    name: "Epic GenAI – Document Extraction UI",
    company: "Bourntec Solutions",
    context: "An AI-powered document extraction product that needed a usable dashboard.",
    contribution: ["Built the frontend for the AI-powered document extraction dashboard."],
    stack: ["Angular 16", "TypeScript", "RxJS"],
    outcome: "Delivered the user-facing dashboard for an AI product."
  },
  {
    name: "DDMO Provider Portal – Dental Insurance",
    company: "Bourntec Solutions",
    context: "A portal for dental insurance providers to onboard and use services.",
    contribution: ["Built a responsive provider portal interface supporting onboarding and service workflows."],
    stack: ["Angular 17", "TypeScript", "Angular Material"],
    outcome: "Delivered a responsive portal covering onboarding and service workflows."
  }
];

export const otherWork = [
  "Epic Custom Invoice (insurance): enterprise invoicing UI on Microsoft Azure — Angular 13, Kendo UI.",
  "Apollo Manufacturing (B2B e-commerce): developed and managed a cloud-hosted platform — Angular 13, Spring Boot, AWS."
];

export const experience = [
  {
    role: "Systems Engineer (Assistant Lead)",
    company: "Tata Consultancy Services",
    place: "Kochi, India",
    period: "Dec 2024 – Aug 2026",
    points: [
      "Guided and mentored a team of 6 junior developers and supported Angular releases.",
      "Owned the full frontend cycle: UI design, implementation, debugging and production release.",
      "Built responsive, cross-browser interfaces in multidisciplinary Agile teams.",
      "Improved application performance through code optimization and debugging.",
      "Received the Star Team and Best Team awards."
    ]
  },
  {
    role: "Associate Software Engineer",
    company: "Bourntec Solutions",
    place: "Kochi, India",
    period: "Apr 2021 – Sep 2024",
    points: [
      "Delivered 5 enterprise projects with Angular 13 to 17 across insurance, government, AI and e-commerce.",
      "Developed full-stack modules with Angular, Angular Material, Kendo UI, Java and Spring Boot.",
      "Built reusable components to speed up development across modules.",
      "Troubleshot REST API issues and supported iterative Agile releases on fast timelines."
    ]
  },
  {
    role: "Web Developer",
    company: "StudyBored",
    place: "Ernakulam, India",
    period: "Sep 2020 – Apr 2021",
    points: []
  }
];

export const skills = [
  { group: "Frontend", items: ["Angular", "TypeScript", "JavaScript", "RxJS", "NgRx", "HTML5", "CSS3", "Angular Material", "Kendo UI", "Bootstrap"] },
  { group: "Backend", items: ["Java", "Spring Boot", "RESTful APIs", "Microservices"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL"] },
  { group: "Cloud", items: ["AWS", "Azure"] },
  { group: "Testing", items: ["Jasmine", "Karma", "Jest"] },
  { group: "Workflow", items: ["CI/CD", "Git", "JIRA", "Agile/Scrum", "Performance optimization"] }
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Mahaguru Institute of Technology (APJ Abdul Kalam Technological University)",
  period: "2015 – 2019"
};

export const certifications = [
  "K2 IT Developer – Expert (Nintex Workflow Automation Platform)",
  "Java Professional Course (Udemy)",
  "Angular: Beginner to Advanced Architecture (Udemy)"
];

export const awards = ["Star Team Award, TCS", "Best Team Award, TCS"];

export const languages = "Malayalam (native), English (proficient), Hindi (basic), Tamil (basic)";

export const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" }
];
