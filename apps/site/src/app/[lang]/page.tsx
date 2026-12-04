import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "./dictionaries";
import { Metadata } from "next";
import { Cover } from "@/components/cover";
import { CalmToggle } from "@/components/calm-toggle";
import { loadChapter } from "@/content/chapters";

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

  const dict = await loadDictionary(lang);
  const text = dict.cover;
  // last review will come from the db
  const latestReview: string | null = null;

  const Origins = await loadChapter("origini", lang);

  return (
    <main className="flex min-h-dvh flex-col items-center gap-3 px-4 py-3">
      <div className="flex w-full max-w-150 justify-end">
        <CalmToggle label={text.calm} />
      </div>
      <div className="relative aspect-2/3 h-[calc(100dvh-5rem)] min-h-144 max-w-full scroll-recede">
        <Cover lang={lang} latestReview={latestReview} text={text} />
      </div>
      <article className="w-full max-w-5xl space-y-12 py-16">
        <Origins />
      </article>
    </main>
  );
}
