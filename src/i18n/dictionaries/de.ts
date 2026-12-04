import type { Dictionary } from "./en";

const sharedSections = [
  {
    heading: "Das Problem",
    body: [
      "[Beginne mit der Ausgangslage in einfachen Worten. Was war langsam, nicht barrierefrei oder schwer zu warten, und wen hat das betroffen.]",
      "[Ein zweiter Absatz mit der Rahmenbedingung, die es interessant gemacht hat: eine Deadline, eine Legacy-Codebasis, ein striktes Barrierefreiheitsziel.]",
    ],
  },
  {
    heading: "Die Entscheidung",
    body: [
      "[Erkläre die eine technische Entscheidung, die man kennen sollte, und die Alternative, die du verworfen hast.]",
    ],
  },
  {
    heading: "Das Ergebnis",
    body: [
      "[Was sich für Nutzer und Team verändert hat. Eine konkrete Zahl, und was du heute anders machen würdest.]",
    ],
  },
];

const codeCaption =
  "Abb. 1. Scrollgesteuerte Einblendung in reinem CSS: kein JavaScript, läuft außerhalb des Hauptthreads.";

export const de: Dictionary = {
  meta: {
    title: "Dein Name, Frontend Engineer",
    titleTemplate: "%s | Dein Name",
    description: "[Ein Satz dazu, mit wem du arbeitest und worin du am stärksten bist.]",
  },
  common: {
    language: "Sprache",
    footerStats: "Diese Seite: [XX] KB · Lighthouse [100]",
  },
  header: {
    work: "Projekte",
    about: "Über mich",
    contact: "Kontakt",
    mainNav: "Hauptnavigation",
    search: "Suche",
    searchDialog: "Suchen oder springen zu",
    searchPlaceholder: "Suchen oder springen zu…",
    searchLabel: "Suche",
    noResults: "Keine Ergebnisse.",
  },
  hero: {
    role: "Frontend Engineer",
    availability: "Verfügbar ab [Monat]",
    headline: {
      before: "Oberflächen, die sich ",
      highlight: "schnell",
      after: " anfühlen, scharf aussehen und für alle funktionieren.",
    },
    intro: "[Ein Satz dazu, mit wem du arbeitest und worin du am stärksten bist.]",
  },
  portrait: {
    alt: "[Kurze Beschreibung deines Fotos]",
    caption: "[Dein Foto]",
  },
  personalize: {
    heading: "Personalisieren",
    hint: "Wähle die Akzentfarbe. Die ganze Seite folgt.",
    dark: "Dunkler Modus",
    light: "Heller Modus",
    accents: {
      lime: "Limette",
      orange: "Orange",
      lavender: "Lavendel",
      sky: "Himmelblau",
      pink: "Pink",
    },
  },
  work: {
    heading: "Ausgewählte Projekte",
    caseStudy: "Fallstudie",
  },
  about: {
    heading: "Über mich",
    bioLabel: "Kurzbiografie",
    statement: "[Ein kurzes, persönliches Statement dazu, wie du arbeitest und was dir wichtig ist.]",
    body: "[Zwei oder drei Sätze zu deinem Hintergrund und dazu, was du als Nächstes suchst.]",
    cta: "Lass uns etwas Schnelles bauen.",
  },
  experience: {
    heading: "Erfahrung",
    jobs: [
      { role: "[Rolle]", company: "[Unternehmen]", years: "2024–heute" },
      { role: "[Rolle]", company: "[Unternehmen]", years: "2021–24" },
      { role: "[Rolle]", company: "[Unternehmen]", years: "2018–21" },
    ],
  },
  stack: {
    heading: "Tech-Stack",
    groups: {
      languages: "Sprachen",
      frameworks: "Frameworks",
      ecommerce: "E-Commerce",
      templating: "Templating",
      tooling: "Tooling",
      ai: "KI-Assistenten",
    },
  },
  caseStudy: {
    label: "Fallstudie",
    role: "Rolle",
    year: "Jahr",
    stack: "Stack",
    result: "Ergebnis",
    next: "Nächste Fallstudie",
  },
  projects: {
    "project-one": {
      title: "[Projekt eins]",
      tags: "Designsystem · Barrierefreiheit",
      summary: "[Eine Zeile zum Problem und zu deiner Rolle.]",
      role: "[Deine Rolle]",
      stack: "[TypeScript, Framework, Tooling]",
      result: "[Kennzahl]: [vorher] → [nachher]",
      intro: "[Zwei Sätze zum Problem, zum Team und zu deiner Verantwortung.]",
      sections: sharedSections,
      codeCaption,
    },
    "project-two": {
      title: "[Projekt zwei]",
      tags: "Storefront · Performance",
      summary: "[Eine Zeile zum Problem und zu deiner Rolle.]",
      role: "[Deine Rolle]",
      stack: "[TypeScript, Framework, Tooling]",
      result: "[Kennzahl]: [vorher] → [nachher]",
      intro: "[Zwei Sätze zum Problem, zum Team und zu deiner Verantwortung.]",
      sections: sharedSections,
      codeCaption,
    },
    "project-three": {
      title: "[Projekt drei]",
      tags: "Web-App · Motion",
      summary: "[Eine Zeile zum Problem und zu deiner Rolle.]",
      role: "[Deine Rolle]",
      stack: "[TypeScript, Framework, Tooling]",
      result: "[Kennzahl]: [vorher] → [nachher]",
      intro: "[Zwei Sätze zum Problem, zum Team und zu deiner Verantwortung.]",
      sections: sharedSections,
      codeCaption,
    },
  },
};
