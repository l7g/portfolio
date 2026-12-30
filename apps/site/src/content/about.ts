import "server-only";
import type { Locale } from "@/app/[lang]/dictionaries";

const about = {
  it: () => import("./about/it.mdx"),
  en: () => import("./about/en.mdx"),
};

export const loadAbout = async (lang: Locale) => (await about[lang]()).default;
