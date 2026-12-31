import "server-only";
import { hasSection, SectionSlug } from "./sections";
import { Locale } from "@/app/[lang]/dictionaries";
import type { MDXContent } from "mdx/types";
import { Section } from "@portfolio/ui";

const files = import.meta.glob<{
  default: MDXContent;
  meta: unknown;
  Cover?: MDXContent;
}>("./pieces/*/*.mdx");

const texts = import.meta.glob<{ default: string }>("./pieces/*/*.mdx", {
  query: "?raw",
});

type Link = { label: string; href: string };

export type PieceMeta = {
  section: SectionSlug;
  date: string; // "AAAA-mm-DD"
  title: string;
  subtitle: string;
  summary: string;
  sources?: Link[];
  method?: Link[];
  score?: Section[];
  draft?: boolean;
};

function checkMeta(meta: unknown, file: string): PieceMeta {
  const m = meta as Partial<Record<keyof PieceMeta, unknown>> | undefined;
  if (!m) throw new Error(`${file}: manca "export const meta"`);
  const allowed = [
    "section",
    "date",
    "title",
    "subtitle",
    "summary",
    "sources",
    "method",
    "score",
    "draft",
  ];
  for (const key of Object.keys(m)) {
    if (!allowed.includes(key))
      throw new Error(`${file}: campo sconosciuto "${key}"`);
  }
  if (typeof m.section !== "string" || !hasSection(m.section))
    throw new Error(`${file}: "section" non è una sezione valida`);
  for (const key of ["date", "title", "subtitle", "summary"] as const) {
    if (typeof m[key] !== "string" || m[key] === "")
      throw new Error(`${file}: manca "${key}"`);
  }
  for (const key of ["sources", "method", "score"] as const) {
    if (m[key] !== undefined && !Array.isArray(m[key]))
      throw new Error(`${file}: "${key}" deve essere una lista`);
  }
  return m as PieceMeta;
}

export type Piece = {
  slug: string;
  meta: PieceMeta;
  minutes: number;
  Body: MDXContent;
  Cover?: MDXContent;
};

const showDrafts = process.env.NODE_ENV === "development";
const slugOf = (path: string) => path.split("/")[2]!;

export function readingMinutes(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export async function getPieces(lang: Locale): Promise<Piece[]> {
  const paths = Object.keys(files).filter((p) => p.endsWith(`/${lang}.mdx`));
  const pieces = await Promise.all(
    paths.map(async (path) => {
      const file = await files[path]!();
      const raw = await texts[path]!();
      return {
        slug: slugOf(path),
        meta: checkMeta(file.meta, path),
        minutes: readingMinutes(raw.default),
        Body: file.default,
        Cover: file.Cover,
      };
    }),
  );
  return pieces
    .filter((p) => showDrafts || !p.meta.draft)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

// I pezzi di una sezione, in ordine cronologico discendente.
export const getSectionPieces = async (section: SectionSlug, lang: Locale) =>
  (await getPieces(lang)).filter((p) => p.meta.section === section);

// Un pezzo: deve esistere E stare in quella sezione
export const getPiece = async (
  section: SectionSlug,
  slug: string,
  lang: Locale,
) =>
  (await getPieces(lang)).find(
    (p) => p.meta.section === section && p.slug === slug,
  );
