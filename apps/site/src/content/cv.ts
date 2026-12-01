import "server-only";
import type { Locale } from "@/app/[lang]/dictionaries";

const cv = {
  it: () => import("./cv/it.mdx"),
  en: () => import("./cv/en.mdx"),
};

export const loadCv = async (lang: Locale) => (await cv[lang]()).default;
