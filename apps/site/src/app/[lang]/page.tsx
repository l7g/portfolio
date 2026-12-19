import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "./dictionaries";
import { Metadata } from "next";
import Link from "next/link";
import { getPieces } from "@/content/pieces";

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
  const [first, ...others] = await getPieces(lang);

  return (
    <main className="mx-auto max-w-310 space-y-14 px-6 py-10">
      <p className="text-sm text-ink-soft">{text.placeholder}</p>

      {first && (
        <article className="border-3 border-ink bg-surface p-8">
          <p className="text-sm font-bold">
            {text.sections[first.meta.section]}
          </p>
          <h1 className="font-display text-display font-black">
            {first.meta.title}
          </h1>
          <p className="text-lg">{first.meta.summary}</p>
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
        </article>
      )}

      <section className="space-y-5">
        <h2 className="border-b-3 border-ink font-display text-title font-black">
          {text.latest}
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2">
          {others.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${lang}/${p.meta.section}/${p.slug}`}
                className="block border-3 border-ink bg-surface p-5"
              >
                <h3 className="font-display text-lg font-bold">
                  {p.meta.title}
                </h3>
                <p className="text-ink-soft">{p.meta.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
