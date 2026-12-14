import { hasSection, sectionSlugs } from "@/content/sections";
import { hasLocale, loadDictionary } from "../dictionaries";
import { notFound } from "next/navigation";
import { piecesBySection } from "@/content/pieces";
import Link from "next/link";

export const instant = false;

export async function generateStaticParams() {
  return sectionSlugs.map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: PageProps<"/[lang]/[section]">) {
  const { lang, section } = await params;
  if (!hasLocale(lang) || !hasSection(section)) notFound();

  const text = (await loadDictionary(lang)).site;
  const list = piecesBySection(section);

  return (
    <main className="mx-auto max-w-310 space-y-8 px-6 py-10">
      <h1 className="font-display text-display font-black">
        {text.sections[section]}
      </h1>
      <p className="text-sm text-ink-soft">{text.placeholder}</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/${lang}/${section}/${p.slug}`}
              className="block border-spacing-3 border-ink bg-surface p-5"
            >
              <h2 className="font-display text-lg font-bold">
                {p.title[lang]}
              </h2>
              <p className="text-ink-soft">{p.summary[lang]}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
