// The home page is English only. The legal documents are published in both.
export const locales = ["en", "ko"] as const;
export type Locale = (typeof locales)[number];
export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
