import { hasSection, sectionSlugs } from "@/content/sections";
import { hasLocale, loadDictionary } from "../dictionaries";
import { notFound } from "next/navigation";
import { getSectionPieces } from "@/content/pieces";
import Link from "next/link";
import { Metadata } from "next";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[section]">): Promise<Metadata> {
  const { lang, section } = await params;
  if (!hasLocale(lang) || !hasSection(section)) {
    notFound();
  }
  const dict = await loadDictionary(lang);
  return {
    title: `${dict.site.sections[section]} - ${dict.site.name}`,
    description: dict.about.description,
    alternates: { languages: { en: `/en/${section}`, it: `/it/${section}` } },
  };
}

export async function generateStaticParams() {
  return sectionSlugs.map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: PageProps<"/[lang]/[section]">) {
  const { lang, section } = await params;
  if (!hasLocale(lang) || !hasSection(section)) notFound();

  const text = (await loadDictionary(lang)).site;
  const list = await getSectionPieces(section, lang);

  return (
    <main className="mx-auto max-w-grid space-y-8 px-6 py-10">
      <h1 className="font-display text-display font-black">
        {text.sections[section]}
      </h1>
      {list.length === 0 && (
        <p className="text-sm text-ink-soft">{text.empty}</p>
      )}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/${lang}/${section}/${p.slug}`}
              className="block h-full border-3 border-ink bg-surface p-5"
            >
              <h2 className="font-display text-lg font-bold">{p.meta.title}</h2>
              <p className="text-ink-soft">{p.meta.subtitle}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
