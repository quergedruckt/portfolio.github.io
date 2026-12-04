export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** localStorage key that remembers the visitor's language choice. */
export const LANG_STORAGE_KEY = "pref-lang";
