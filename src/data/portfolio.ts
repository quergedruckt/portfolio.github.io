// Language-neutral data: names, years, slugs, icons, code. All translatable copy lives in
// src/i18n/dictionaries/{en,de}.ts. Replace the [bracketed] placeholders there.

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
import type { Dictionary, ProjectSlug } from "@/i18n/dictionaries/en";
import { csharpIcon, javaIcon, liquidIcon, openaiIcon, twigIcon, type RawIcon } from "./extra-icons";

export type ProjectVisual = "components" | "metric" | "shapes";

/** A project with its copy resolved for one language. */
export type Project = {
  slug: ProjectSlug;
  number: string;
  year: string;
  visual: ProjectVisual;
  /** Shown big in the "metric" visual. */
  metric?: string;
  title: string;
  tags: string;
  summary: string;
  role: string;
  stack: string;
  result: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  code: { language: string; caption: string; source: string };
};

const codeSource = `.reveal {
  animation: fade-up linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 60%;
}`;

const projectBase: { slug: ProjectSlug; number: string; year: string; visual: ProjectVisual; metric?: string }[] = [
  { slug: "project-one", number: "01", year: "2026", visual: "components" },
  { slug: "project-two", number: "02", year: "2025", visual: "metric", metric: "−XX%" },
  { slug: "project-three", number: "03", year: "2024", visual: "shapes" },
];

export function getProjects(dict: Dictionary): Project[] {
  return projectBase.map((base) => {
    const { codeCaption, ...text } = dict.projects[base.slug];
    return { ...base, ...text, code: { language: "css", caption: codeCaption, source: codeSource } };
  });
}

export const projectSlugs = projectBase.map((p) => p.slug);

export function getProject(dict: Dictionary, slug: string) {
  return getProjects(dict).find((p) => p.slug === slug);
}

export function getNextProject(dict: Dictionary, slug: string) {
  const projects = getProjects(dict);
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

export const profile = {
  name: "Anna Schwedes",
  role: "Frontend developer",
  email: "schwedes.anna@gmail.com",
  availability: "Available from 2027",
  year: 2026,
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
  { role: "Frontend Developer", company: "Strix DE", years: "2025–Present" },
  { role: "Fullstack Developer", company: "bestit GmbH", years: "2023–25" },
  { role: "Frontend Developer", company: "Awesome Technologies Innovationslabor GmbH", years: "2021–23" },
  { role: "Fullstack Developer", company: ":em engineering methods AG", years: "2018–21" },
];

export type TechItem = {
  name: string;
  /** From `simple-icons` or `extra-icons.ts`. Both render as a single-colour mark. */
  icon: SimpleIcon | RawIcon;
};

// Placeholder stack: replace with your own. Group labels come from the dictionaries (`stack.groups`).
export const techStack: { id: keyof Dictionary["stack"]["groups"]; items: TechItem[] }[] = [
  {
    id: "languages",
    items: [
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", icon: siCss },
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      { name: "C#", icon: csharpIcon },
      { name: "Java", icon: javaIcon },
    ],
  },
  {
    id: "frameworks",
    items: [
      { name: "React", icon: siReact },
      { name: "Angular", icon: siAngular },
      { name: "Vue.js", icon: siVuedotjs },
    ],
  },
  {
    id: "ecommerce",
    items: [
      { name: "Shopify", icon: siShopify },
      { name: "Shopware 6", icon: siShopware },
    ],
  },
  {
    id: "templating",
    items: [
      { name: "Twig", icon: twigIcon },
      { name: "Liquid", icon: liquidIcon },
    ],
  },
  {
    id: "tooling",
    items: [
      { name: "Git", icon: siGit },
      { name: "Docker", icon: siDocker },
      { name: "Figma", icon: siFigma },
    ],
  },
  {
    id: "ai",
    items: [
      { name: "Claude Code", icon: siClaudecode },
      { name: "ChatGPT", icon: openaiIcon },
      { name: "Gemini", icon: siGooglegemini },
    ],
  },
];
