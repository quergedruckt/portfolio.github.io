# Portfolio

Frontend engineer portfolio. Next.js (App Router), React, TypeScript, plain CSS. Greyscale bento layout with one visitor-chosen accent color.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Deploy (GitHub Pages)

The site is a static export: `npm run build` writes plain HTML to `out/`.

1. Create a new GitHub repo for the portfolio and push this project to its `main` branch.
2. In the repo, go to Settings, Pages, and set the source to **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds and publishes `out/` on every push to `main`.
4. For a custom domain: add it under Settings, Pages, then point DNS at GitHub (a CNAME record to `<username>.github.io` for a subdomain, or A records for an apex domain). Optionally add the domain to a `public/CNAME` file.

The site is served from the domain root, so no `basePath` is needed. If you ever host it under a path like `username.github.io/portfolio`, add `basePath: "/portfolio"` to `next.config.ts`.

Cache Components and partial prerendering are turned off in `next.config.ts` because they cannot be used with a static export. The site does not need them.

## Where things live

| Path | What |
| --- | --- |
| `src/i18n/dictionaries/en.ts`, `de.ts` | All copy, in English and German. Replace the `[bracketed]` placeholders in both. `de.ts` is typed against `en.ts`, so a missing key fails the build. |
| `src/data/portfolio.ts` | Language-neutral data: name, email, project slugs and years, tech stack icons. |
| `src/app/globals.css` | Design tokens (theme, accent, tile tones) and all styles. |
| `src/app/[lang]/page.tsx` | Home page, composed from tiles. One copy per language (`/en/`, `/de/`). |
| `src/app/(root)/page.tsx` | The bare `/` URL: picks a language in the browser and redirects. |
| `src/app/[lang]/work/[slug]/page.tsx` | Case study template, one page per project and language. |
| `src/components/` | Tiles, header, footer, command palette. |
| `src/lib/preferences.ts` | Theme and accent state. `<html data-theme data-accent>` is the source of truth, saved to `localStorage`. |
| `src/lib/init-preferences-script.ts` | Inline script that applies saved preferences before first paint (no flash). |

## Adding a project

Add the slug, number, year and visual to `projectBase` in `src/data/portfolio.ts`, then add the same slug under `projects` in both dictionaries. It appears on the home page and gets its own `/<lang>/work/<slug>/` page. Project tiles cycle through three grey tones.

## Languages

English (`/en/`) and German (`/de/`). The header has an EN / DE switch that keeps you on the same page and remembers the choice in `localStorage`. Visiting `/` redirects to the saved language, else the browser language if it is German, else English. To add a language, add it to `locales` in `src/i18n/config.ts` and create a dictionary file typed as `Dictionary`.

## Notes

- Fonts (Bricolage Grotesque, Inter, JetBrains Mono) are self-hosted through `next/font`.
- `⌘K` / `Ctrl+K` opens a search dialog built on the native `<dialog>` element.
- The home page is three bundles (intro, work, about), each with a heading and a wide gap between them. Add new tiles to the bundle they belong to rather than as loose extras.
