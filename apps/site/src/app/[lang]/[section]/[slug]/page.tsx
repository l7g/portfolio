import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "../../dictionaries";
import { hasSection } from "@/content/sections";
import { getPiece, getPieces } from "@/content/pieces";
import { Metadata } from "next";
import { formatDate } from "@/content/format";
import { ScoreTable, scoreTotal } from "@portfolio/ui";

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
    description: piece.meta.summary,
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
  const { meta, Body, minutes } = piece;

  const date = formatDate(meta.date, lang);

  const total = meta.score ? scoreTotal(meta.score) : null;

  return (
    <main className="mx-auto max-w-read space-y-6 px-6 py-10">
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
      <p className="text-sm text-ink-soft">
        {text.sections[section]} &middot;{" "}
        <time dateTime={meta.date}>{date}</time> &middot; {minutes}{" "}
        {text.minutes}
      </p>
      <h1 className="font-display text-title font-black">{meta.title}</h1>
      <p className="text-lg text-ink-soft">{meta.subtitle}</p>
      <div className="bg-fill-warm p-6 flex items-center gap-6">
        {total !== null && (
          <div className="flex flex-none flex-col items-center">
            <span className="font-display text-display font-black">
              {total}
            </span>
            <p>{text.outOf}</p>
          </div>
        )}
        <div>
          <p className="font-bold">{text.inShort}</p>
          <p>{meta.summary}</p>
        </div>
      </div>
      <div className="space-y-5 text-lg leading-[1.7]">
        <Body />
      </div>
      {meta.score && (
        <section id="score" className="space-y-3 border-t-3 border-ink pt-6">
          <h2 className="font-display text-title font-black">
            {text.scoreTitle}
          </h2>
          <ScoreTable sections={meta.score} />
          <p className="text-ink-soft text-sm">{text.scoreNote}</p>
        </section>
      )}
      {(meta.sources || meta.method) && (
        <section id="sources" className="space-y-3 border-t-3 border-ink pt-6">
          <h2 className="font-display text-title font-black">{text.sources}</h2>
          {meta.sources && (
            <ol className="list-decimal space-y-2 pl-6">
              {meta.sources.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          )}
          {meta.method && (
            <p>
              {text.redo}{" "}
              {meta.method.map((m) => (
                <a
                  key={m.href}
                  href={m.href}
                  className="mr-3 font-bold underline"
                >
                  {m.label}
                </a>
              ))}
            </p>
          )}
        </section>
      )}
    </main>
  );
}
