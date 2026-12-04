import Link from "next/link";
import { profile, getProjects } from "@/data/portfolio";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { CommandPalette, type PaletteItem } from "./CommandPalette";
import { LanguageSwitch } from "./LanguageSwitch";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { header } = dict;
  const paletteItems: PaletteItem[] = [
    { label: header.work, href: `/${lang}/#work` },
    { label: header.about, href: `/${lang}/#about` },
    ...getProjects(dict).map((p) => ({ label: p.title, href: `/${lang}/work/${p.slug}/`, hint: p.year })),
    { label: header.contact, href: `mailto:${profile.email}` },
  ];

  return (
    <header className="site-header">
      <Link href={`/${lang}/`} className="wordmark">
        <span className="wordmark__dot" aria-hidden="true" />
        {profile.name}
      </Link>
      <nav className="site-nav" aria-label={header.mainNav}>
        <Link href={`/${lang}/#work`}>{header.work}</Link>
        <Link href={`/${lang}/#about`}>{header.about}</Link>
        <CommandPalette
          items={paletteItems}
          labels={{
            search: header.search,
            dialog: header.searchDialog,
            placeholder: header.searchPlaceholder,
            input: header.searchLabel,
            empty: header.noResults,
          }}
        />
        <LanguageSwitch lang={lang} label={dict.common.language} />
      </nav>
    </header>
  );
}
