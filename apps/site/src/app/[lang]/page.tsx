import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "./dictionaries";
import { Metadata } from "next";
import Link from "next/link";
import { getPieces } from "@/content/pieces";
import { formatDate } from "@/content/format";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }
  const dict = await loadDictionary(lang);
  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
    alternates: { languages: { en: "/en", it: "/it" } },
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }
  const text = (await loadDictionary(lang)).site;
  const all = await getPieces(lang);
  const [first, ...others] = all;

  // Get last review
  const review = all.find((r) => r.meta.section === "reviews");
  // Get all latest, but last review
  const latest = others.filter((r) => r.slug !== review?.slug);

  return (
    <main className="mx-auto max-w-grid space-y-14 px-6 py-10 print:max-w-none">
      {first && (
        <article className="flex flex-wrap border-3 border-ink bg-surface">
          {first.Cover && (
            <div className="flex min-w-0 flex-[1_1_26rem] flex-col justify-center gap-4 border-b-3 border-ink bg-fill-cool p-10 md:border-r-3 md:border-b-0">
              <first.Cover />
            </div>
          )}
          <div className="flex min-w-0 flex-[1_1_26rem] flex-col justify-center gap-4 p-10">
            <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-soft">
              <span className="bg-ink px-2 font-bold text-surface">
                {text.sections[first.meta.section]}
              </span>
              <time dateTime={first.meta.date}>
                {formatDate(first.meta.date, lang)}
              </time>
              <span>
                {first.minutes} {text.minutes}
              </span>
            </p>
            <h1 className="font-display text-display font-black">
              {first.meta.title}
            </h1>
            <p className="text-lg">{first.meta.subtitle}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              <Link
                href={`/${lang}/${first.meta.section}/${first.slug}`}
                className="inline-block border-3 border-ink bg-accent px-4 py-3 font-bold"
              >
                {text.read}
              </Link>
              {first.meta.method && (
                <Link
                  href={`/${lang}/${first.meta.section}/${first.slug}#sources`}
                  className="underline"
                >
                  {text.dataMethod}
                </Link>
              )}
            </div>
          </div>
        </article>
      )}

      {latest.length > 0 && (
        <section className="space-y-5">
          <h2 className="border-b-3 border-ink font-display text-title font-black">
            {text.latest}
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2">
            {latest.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${lang}/${p.meta.section}/${p.slug}`}
                  className="flex h-full flex-col gap-2 border-3 border-ink bg-surface p-5"
                >
                  <span className="bg-ink px-2 font-bold text-surface self-start">
                    {text.sections[p.meta.section]}
                  </span>
                  <h3 className="font-display text-title font-bold">
                    {p.meta.title}
                  </h3>
                  <p className="text-ink-soft">{p.meta.subtitle}</p>
                  <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-soft mt-auto">
                    <time dateTime={p.meta.date}>
                      {formatDate(p.meta.date, lang)}
                    </time>
                    <span>
                      {p.minutes} {text.minutes}
                    </span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-wrap gap-6">
        {review && (
          <div className="flex-[2_1_30rem] flex flex-col gap-4 border-3 border-ink bg-fill-warm p-8">
            <h2 className="font-display text-title font-black">
              {text.weeklyReview}
            </h2>
            <p className="text-lg">
              <strong>{review.meta.title}</strong>
              <br />
              {review.meta.subtitle}
            </p>
            <Link
              href={`/${lang}/reviews/${review.slug}`}
              className="inline-block border-3 bg-surface px-4 py-3 font-bold mt-auto self-start"
            >
              {text.readReview}
            </Link>
          </div>
        )}

        <div className="flex-[1_1_26rem] flex flex-col gap-4 border-3 border-ink bg-ink text-surface p-8">
          <p className="inline-block bg-accent px-2 text-ink font-bold self-start">
            {text.twitchTag}
          </p>
          <h2 className="font-display text-title font-black">
            {text.twitchTitle}
          </h2>
          <p className="text-lg">{text.twitchText}</p>
          <a
            href={text.twitchUrl}
            className="inline-block border-3 border-accent bg-accent px-4 py-3 font-bold text-ink mt-auto self-start"
          >
            {text.twitchCta}
          </a>
        </div>
      </section>
    </main>
  );
}
