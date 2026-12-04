// All visible copy, English. German lives in de.ts and must have the same shape
// (it is typed against this file, so a missing key is a compile error).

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

const codeCaption = "Fig. 1. Scroll-driven reveal in plain CSS: no JavaScript, runs off the main thread.";

export const en = {
  meta: {
    title: "Your Name, Frontend engineer",
    titleTemplate: "%s | Your Name",
    description: "[One sentence on who you work with and what you are best at.]",
  },
  common: {
    language: "Language",
    footerStats: "This page: [XX] KB · Lighthouse [100]",
  },
  header: {
    work: "Work",
    about: "About",
    contact: "Contact",
    mainNav: "Main",
    search: "Search",
    searchDialog: "Search or jump to",
    searchPlaceholder: "Search or jump to…",
    searchLabel: "Search",
    noResults: "No results.",
  },
  hero: {
    role: "Frontend engineer",
    availability: "Available from [month]",
    headline: {
      before: "Interfaces that feel ",
      highlight: "fast",
      after: ", look sharp and work for everyone.",
    },
    intro: "[One sentence on who you work with and what you are best at.]",
  },
  portrait: {
    alt: "[Short description of your photo]",
    caption: "[Your photo]",
  },
  personalize: {
    heading: "Make it yours",
    hint: "Pick the accent. The whole page follows.",
    dark: "Dark mode",
    light: "Light mode",
    accents: {
      lime: "Lime",
      orange: "Orange",
      lavender: "Lavender",
      sky: "Sky",
      pink: "Pink",
    },
  },
  work: {
    heading: "Selected work",
    caseStudy: "case study",
  },
  about: {
    heading: "About",
    bioLabel: "Bio",
    statement: "[A short, personal statement about how you work and what you care about.]",
    body: "[Two or three sentences on your background and what you are looking for next.]",
    cta: "Let's build something fast.",
  },
  experience: {
    heading: "Experience",
    jobs: [
      { role: "[Role]", company: "[Company]", years: "2024–Present" },
      { role: "[Role]", company: "[Company]", years: "2021–24" },
      { role: "[Role]", company: "[Company]", years: "2018–21" },
    ],
  },
  stack: {
    heading: "Stack",
    groups: {
      languages: "Languages",
      frameworks: "Frameworks",
      ecommerce: "E-commerce",
      templating: "Templating",
      tooling: "Tooling",
      ai: "AI assistants",
    },
  },
  caseStudy: {
    label: "Case study",
    role: "Role",
    year: "Year",
    stack: "Stack",
    result: "Result",
    next: "Next case study",
  },
  projects: {
    "project-one": {
      title: "[Project one]",
      tags: "Design system · Accessibility",
      summary: "[One line on the problem and your role.]",
      role: "[Your role]",
      stack: "[TypeScript, framework, tooling]",
      result: "[Metric]: [before] → [after]",
      intro: "[A two-sentence summary of the problem, the team and what you were responsible for.]",
      sections: sharedSections,
      codeCaption,
    },
    "project-two": {
      title: "[Project two]",
      tags: "Storefront · Performance",
      summary: "[One line on the problem and your role.]",
      role: "[Your role]",
      stack: "[TypeScript, framework, tooling]",
      result: "[Metric]: [before] → [after]",
      intro: "[A two-sentence summary of the problem, the team and what you were responsible for.]",
      sections: sharedSections,
      codeCaption,
    },
    "project-three": {
      title: "[Project three]",
      tags: "Web app · Motion",
      summary: "[One line on the problem and your role.]",
      role: "[Your role]",
      stack: "[TypeScript, framework, tooling]",
      result: "[Metric]: [before] → [after]",
      intro: "[A two-sentence summary of the problem, the team and what you were responsible for.]",
      sections: sharedSections,
      codeCaption,
    },
  },
};

export type Dictionary = typeof en;
export type ProjectSlug = keyof Dictionary["projects"];
