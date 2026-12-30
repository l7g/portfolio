import type { Metadata } from "next";
import { hasLocale, loadDictionary } from "../dictionaries";
import { notFound } from "next/navigation";
import { loadCv } from "@/content/cv";
import { loadProfile } from "@/content/profile";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/cv">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }
  const profile = await loadProfile(lang);
  const dict = await loadDictionary(lang);
  return {
    title: `${dict.cv.title} - Laurent Gagné`,
    description: profile.summary,
    alternates: { languages: { en: "/en/cv", it: "/it/cv" } },
  };
}

export default async function CvPage({ params }: PageProps<"/[lang]/cv">) {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }
  const Cv = await loadCv(lang);
  return (
    <main className="mx-auto w-full max-w-read space-y-4 px-6 py-10 print:max-w-none print:p-0">
      <Cv />
    </main>
  );
}
