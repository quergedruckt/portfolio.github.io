"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANG_STORAGE_KEY, locales, type Locale } from "@/i18n/config";

// Swaps the first path segment, so /en/work/x/ becomes /de/work/x/. The choice is
// remembered so a later visit to "/" goes straight to this language.
export function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/[^/]+/, "") || "/";

  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${rest}`}
          lang={locale}
          hrefLang={locale}
          aria-current={locale === lang ? "true" : undefined}
          onClick={() => {
            try {
              localStorage.setItem(LANG_STORAGE_KEY, locale);
            } catch {
              // Storage can be unavailable (private mode). The choice just won't persist.
            }
          }}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
