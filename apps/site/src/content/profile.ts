import "server-only";
import type { Locale } from "@/app/[lang]/dictionaries";

export type Entry = {
  when: string;
  title: string;
  text: string;
  link?: { label: string; href: string };
};

export type Profile = {
  role: string;
  status: string;
  summary: string;
  jobs: Entry[];
  education: Entry[];
  tools: string[];
  languages: string[];
};

const profiles = {
  it: () => import("./profile/it"),
  en: () => import("./profile/en"),
};

export const loadProfile = async (lang: Locale) =>
  (await profiles[lang]()).profile;
