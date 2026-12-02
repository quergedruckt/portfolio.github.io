// All copy on the site lives here. Replace the [bracketed] placeholders with real content.

import {
  siAngular,
  siClaudecode,
  siCss,
  siDocker,
  siFigma,
  siGit,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siReact,
  siShopify,
  siShopware,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

export type ProjectVisual = "components" | "metric" | "shapes";

export type Project = {
  slug: string;
  number: string;
  year: string;
  title: string;
  tags: string;
  summary: string;
  visual: ProjectVisual;
  /** Shown big in the "metric" visual. */
  metric?: string;
  role: string;
  stack: string;
  result: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  code: { language: string; caption: string; source: string };
};

const sharedCode = {
  language: "css",
  caption: "Fig. 1. Scroll-driven reveal in plain CSS: no JavaScript, runs off the main thread.",
  source: `.reveal {
  animation: fade-up linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 60%;
}`,
};

const sharedSections = [
  {
    heading: "The problem",
    body: [
      "[Start with the situation in plain language. What was slow, inaccessible or hard to maintain, and who felt it.]",
      "[A second paragraph with the constraint that made it interesting: a deadline, a legacy codebase, a strict accessibility target.]",
    ],
  },
  {
    heading: "The decision",
    body: [
      "[Explain the one technical decision worth knowing about, and the alternative you rejected.]",
    ],
  },
  {
    heading: "The result",
    body: [
      "[What changed for users and for the team. One concrete number, and what you would do differently.]",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "project-one",
    number: "01",
    year: "2026",
    title: "[Project one]",
    tags: "Design system · Accessibility",
    summary: "[One line on the problem and your role.]",
    visual: "components",
    role: "[Your role]",
    stack: "[TypeScript, framework, tooling]",
    result: "[Metric]: [before] → [after]",
    intro: "[A two-sentence summary of the problem, the team and what you were responsible for.]",
    sections: sharedSections,
    code: sharedCode,
  },
  {
    slug: "project-two",
    number: "02",
    year: "2025",
    title: "[Project two]",
    tags: "Storefront · Performance",
    summary: "[One line on the problem and your role.]",
    visual: "metric",
    metric: "−XX%",
    role: "[Your role]",
    stack: "[TypeScript, framework, tooling]",
    result: "[Metric]: [before] → [after]",
    intro: "[A two-sentence summary of the problem, the team and what you were responsible for.]",
    sections: sharedSections,
    code: sharedCode,
  },
  {
    slug: "project-three",
    number: "03",
    year: "2024",
    title: "[Project three]",
    tags: "Web app · Motion",
    summary: "[One line on the problem and your role.]",
    visual: "shapes",
    role: "[Your role]",
    stack: "[TypeScript, framework, tooling]",
    result: "[Metric]: [before] → [after]",
    intro: "[A two-sentence summary of the problem, the team and what you were responsible for.]",
    sections: sharedSections,
    code: sharedCode,
  },
];

export const profile = {
  name: "Your Name",
  role: "Frontend engineer",
  email: "hello@example.com",
  availability: "Available from [month]",
  year: 2026,
  headline: {
    before: "Interfaces that feel ",
    highlight: "fast",
    after: ", look sharp and work for everyone.",
  },
  intro: "[One sentence on who you work with and what you are best at.]",
  // Put a photo in /public (e.g. /public/portrait.jpg) and set src to "/portrait.jpg".
  // While src is null the tile shows a placeholder.
  portrait: { src: null as string | null, alt: "[Short description of your photo]" },
  about: {
    statement: "[A short, personal statement about how you work and what you care about.]",
    body: "[Two or three sentences on your background and what you are looking for next.]",
  },
  cta: "Let's build something fast.",
  pageStats: "This page: [XX] KB · Lighthouse [100]",
};

// Placeholder experience: most recent first.
export const experience = [
  { role: "[Role]", company: "[Company]", years: "2024–Present" },
  { role: "[Role]", company: "[Company]", years: "2021–24" },
  { role: "[Role]", company: "[Company]", years: "2018–21" },
];

export type TechItem = {
  name: string;
  /** From `simple-icons`. Items without an icon render as a text chip instead. */
  icon?: SimpleIcon;
};

// Placeholder stack: replace with your own.
export const techStack: { label: string; items: TechItem[] }[] = [
  {
    label: "Languages",
    items: [
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", icon: siCss },
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      // simple-icons has no mark for these two, so they render as text chips
      { name: "C#" },
      { name: "Java" },
    ],
  },
  {
    label: "Frameworks",
    items: [
      { name: "React", icon: siReact },
      { name: "Angular", icon: siAngular },
      { name: "Vue.js", icon: siVuedotjs },
    ],
  },
  {
    label: "E-commerce",
    items: [
      { name: "Shopify", icon: siShopify },
      { name: "Shopware 6", icon: siShopware },
    ],
  },
  {
    label: "Templating",
    items: [{ name: "Twig" }, { name: "Liquid" }],
  },
  {
    label: "Tooling",
    items: [
      { name: "Git", icon: siGit },
      { name: "Docker", icon: siDocker },
      { name: "Figma", icon: siFigma },
    ],
  },
  {
    label: "AI assistants",
    items: [
      { name: "Claude Code", icon: siClaudecode },
      { name: "ChatGPT" }, // no mark in simple-icons: text chip
      { name: "Gemini", icon: siGooglegemini },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
