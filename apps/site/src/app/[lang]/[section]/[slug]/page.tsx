import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "../../dictionaries";
import { hasSection } from "@/content/sections";
import { getPiece, getPieces } from "@/content/pieces";
import { Metadata } from "next";

export const instant = false;

export async function generateStaticParams() {
  const pieces = await getPieces("it");
  return pieces.map((p) => ({ section: p.meta.section, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[section]/[slug]">): Promise<Metadata> {
  const { lang, section, slug } = await params;
  if (!hasLocale(lang) || !hasSection(section)) notFound();
  const piece = await getPiece(section, slug, lang);
  if (!piece) notFound();
  return {
    title: piece.meta.title,
    description: piece.meta.title,
    alternates: {
      languages: {
        it: `/it/${section}/${slug}`,
        en: `/en/${section}/${slug}`,
      },
    },
  };
}

export default async function PiecePage({
  params,
}: PageProps<"/[lang]/[section]/[slug]">) {
  const { lang, section, slug } = await params;
  if (!hasLocale(lang) || !hasSection(section)) notFound();
  const piece = await getPiece(section, slug, lang);
  if (!piece) notFound();
  const text = (await loadDictionary(lang)).site;
  const { meta, Body } = piece;

  return (
    <main className="mx-auto max-w-160 space-y-6 px-6 py-10">
      <nav aria-label="breadcrumb" className="text-sm">
        <ol className="flex gap-2">
          <li>
            <Link href={`/${lang}`} className="underline">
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
      <h1 className="font-display text-title font-black">{meta.title}</h1>
      <p className="text-lg">{meta.summary}</p>
      <div className="space-y-5 text-lg leading-[1.7]">
        <Body />
      </div>
    </main>
  );
}
