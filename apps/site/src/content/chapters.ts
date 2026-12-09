import "server-only";
import type { Locale } from "@/app/[lang]/dictionaries";

const chapters = {
  origini: {
    it: () => import("./chapters/it/origini.mdx"),
    en: () => import("./chapters/en/origini.mdx"),
  },
  "primo-cliente": {
    it: () => import("./chapters/it/primo-cliente.mdx"),
    en: () => import("./chapters/en/primo-cliente.mdx"),
  },
  "numero-in-corso": {
    it: () => import("./chapters/it/numero-in-corso.mdx"),
    en: () => import("./chapters/en/numero-in-corso.mdx"),
  },
  prova: {
    it: () => import("./chapters/it/prova.mdx"),
    en: () => import("./chapters/en/prova.mdx"),
  },
};

export type ChapterSlug = keyof typeof chapters;
export const chapterSlugs = Object.keys(chapters) as ChapterSlug[];
export const hasChapter = (slug: string): slug is ChapterSlug =>
  chapterSlugs.includes(slug as ChapterSlug);
export const loadChapter = async (slug: ChapterSlug, lang: Locale) =>
  (await chapters[slug][lang]()).default;
