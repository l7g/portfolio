import { getPieces } from "@/content/pieces";
import { sectionSlugs } from "@/content/sections";
import type { MetadataRoute } from "next";
import { Locales } from "./[lang]/dictionaries";
import { siteUrl } from "@/content/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about", "/cv", ...sectionSlugs.map((s) => `/${s}`)];
  const pieces = await getPieces("it");
  const paths = [
    ...pages,
    ...pieces.map((p) => `/${p.meta.section}/${p.slug}`),
  ];
  return Locales.flatMap((lang) =>
    paths.map((path) => ({ url: `${siteUrl}/${lang}${path}` })),
  );
}
