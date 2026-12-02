import Link from "next/link";
import { profile, projects } from "@/data/portfolio";
import { CommandPalette, type PaletteItem } from "./CommandPalette";

const paletteItems: PaletteItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  ...projects.map((p) => ({ label: p.title, href: `/work/${p.slug}`, hint: p.year })),
  { label: "Contact", href: `mailto:${profile.email}` },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        <span className="wordmark__dot" aria-hidden="true" />
        {profile.name}
      </Link>
      <nav className="site-nav" aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <CommandPalette items={paletteItems} />
      </nav>
    </header>
  );
}
