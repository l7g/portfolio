import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "../../dictionaries";
import { hasSection } from "@/content/sections";
import { findPiece, pieces } from "@/content/pieces";

export const instant = false;

export async function generateStaticParams() {
  return pieces.map((p) => ({ section: p.section, slug: p.slug }));
}

export default async function PiecePage({
  params,
}: PageProps<"/[lang]/[section]/[slug]">) {
  const { lang, section, slug } = await params;
  if (!hasLocale(lang) || !hasSection(section)) notFound();
  const piece = findPiece(section, slug);
  if (!piece) notFound();
  const text = (await loadDictionary(lang)).site;

  return (
    <main className="mx-auto max-w-160 space-y-6 px-6 py-10">
      <nav aria-label="breadcrumb" className="text-sm">
        <ol className="flex gap-2">
          <li>
            <Link href={` /${lang}`} className="underline">
              {text.home}
            </Link>
          </li>
          <li aria-hidden="true">&rsaquo;</li>
          <li>
            <Link href={`/${lang}/${section}`} className="underline">
              {text.sections[section]}
            </Link>
          </li>
        </ol>
      </nav>
      <h1 className="font-display text-title font-black">
        {piece.title[lang]}
      </h1>
      <p className="text-lg">{piece.summary[lang]}</p>
      <p className="text-sm text-ink-soft">{text.placeholder}</p>
    </main>
  );
}
