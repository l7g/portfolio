import "server-only";

export const sectionSlugs = ["investigations", "reviews", "projects"];
export type SectionSlug = (typeof sectionSlugs)[number];

export const hasSection = (slug: string): slug is SectionSlug =>
  sectionSlugs.includes(slug as SectionSlug);
