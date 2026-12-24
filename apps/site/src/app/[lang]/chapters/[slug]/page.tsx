import { chapterSlugs, hasChapter, loadChapter } from "@/content/chapters";
import { hasLocale } from "../../dictionaries";
import { notFound } from "next/navigation";

export const instant = false;

export async function generateStaticParams() {
  return chapterSlugs.map((slug) => ({ slug }));
}

export default async function ChapterPage({
  params,
}: PageProps<"/[lang]/chapters/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !hasChapter(slug)) {
    notFound();
  }
  const Chapter = await loadChapter(slug, lang);
  return (
    <main className="mx-auto max-w-grid space-y-12 p-8">
      <Chapter />
    </main>
  );
}
