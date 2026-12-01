import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "./dictionaries";
import { Metadata } from "next";
import { Cover } from "@/components/cover";
import { CalmToggle } from "@/components/calm-toggle";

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
  // Giorno 17: arriverà dal database (l'ultima recensione pubblicata).
  const latestReview: string | null = null;

  return (
    <main className="flex min-h-dvh flex-col items-center gap-3 overflow-clip px-4 py-3">
      <div className="flex w-full max-w-150 justify-end">
        <CalmToggle label={text.calm} />
      </div>
      <div className="relative aspect-2/3 h-[calc(100dvh-5rem)] min-h-144 max-w-full">
        <Cover lang={lang} latestReview={latestReview} text={text} />
      </div>
    </main>
  );
}
