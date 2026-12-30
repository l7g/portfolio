import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "../dictionaries";
import Link from "next/link";
import { contacts } from "@/content/contacts";
import { loadProfile } from "@/content/profile";
import { loadAbout } from "@/content/about";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }
  const dict = await loadDictionary(lang);
  return {
    title: `${dict.site.about} - ${dict.site.name}`,
    description: dict.about.description,
    alternates: { languages: { en: "/en/about", it: "/it/about" } },
  };
}

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await loadDictionary(lang);
  const profile = await loadProfile(lang);
  const About = await loadAbout(lang);
  const text = dict.about;
  const link = "font-bold underline underline-offset-4 hover:decoration-3";

  return (
    <main className="mx-auto max-w-read space-y-10 px-6 py-10">
      <h1 className="font-display text-display font-black">{dict.site.name}</h1>

      <div className="space-y-5 text-lg">
        <About />
      </div>

      <section className="space-y-4">
        <h2 className="border-b-3 border-ink font-display text-title">
          {text.behind}
        </h2>
        <h3 className="text-lg font-bold">Laurent Gagné</h3>
        <p>{profile.role}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
          <Link
            href={`/${lang}/cv`}
            className="bg-ink px-5 py-3 font-bold text-surface hover:bg-accent hover:text-ink"
          >
            {dict.cv.title}
          </Link>
          <a href={`mailto:${contacts.email}`} className={link}>
            {text.write}
          </a>
          <a href={contacts.linkedin} className={link}>
            LinkedIn
          </a>
          <a href={contacts.github} className={link}>
            GitHub
          </a>
        </div>
      </section>
    </main>
  );
}
