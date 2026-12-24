import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "../dictionaries";
import Link from "next/link";

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await loadDictionary(lang);

  return (
    <main className="mx-auto max-w-grid space-y-6 px-6 py-10">
      <h1 className="font-display text-display font-black">
        {dict.site.about}
      </h1>
      <p className="text-sm text-ink-soft">{dict.site.placeholder}</p>
      <Link href={`/${lang}/cv`} className="font-bold underline">
        {dict.cv.title}
      </Link>
    </main>
  );
}
