import type { Locale } from "@/app/[lang]/dictionaries";

// "2026-12-18" to "18 dicembre 2026" / "December 18, 2026"
export const formatDate = (date: string, lang: Locale) =>
  new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
