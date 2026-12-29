import { notFound } from "next/navigation";
import { hasLocale, loadDictionary } from "../dictionaries";
import Link from "next/link";
import { Timeline } from "@/components/timeline";
import { contacts } from "@/content/contacts";
import { loadProfile } from "@/content/profile";

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await loadDictionary(lang);
  const profile = await loadProfile(lang);
  const text = dict.about;
  const button = "border-3 border-ink px-4 py-3 font-bold";

  return (
    <main className="mx-auto max-w-read space-y-10 px-6 py-10">
      <section className="space-y-4">
        <h1 className="font-display text-display font-black">Laurent Gagné</h1>
        <p className="text-lg">{profile.role}</p>
        <p className="text-ink-soft">{profile.status}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href={`/${lang}/cv`} className={`${button} bg-accent`}>
            {dict.cv.title}
          </Link>
          <a href={`mailto:${contacts.email}`} className={button}>
            {text.write}
          </a>
          <a href={contacts.linkedin} className={button}>
            LinkedIn
          </a>
          <a href={contacts.github} className={button}>
            GitHub
          </a>
        </div>
      </section>

      <section className="bg-fill-warm p-6 flex items-center gap-6">
        <div>
          <p className="font-bold">{dict.site.inShort}</p>
          <p>{profile.summary}</p>
        </div>
      </section>

      <section className="space-y-6 border-t-3 border-ink pt-6">
        <h2 className="font-display text-title font-black">{text.jobs}</h2>
        <Timeline items={profile.jobs} />
      </section>

      <section className="space-y-6 border-t-3 border-ink pt-6">
        <h2 className="font-display text-title font-black">{text.education}</h2>
        <Timeline items={profile.education} />
      </section>

      <section className="space-y-6 border-t-3 border-ink pt-6">
        <h2 className="font-display text-title font-black">{text.tools}</h2>
        <ul className="flex flex-wrap gap-2">
          {profile.tools.map((tool) => (
            <li key={tool} className="border-2 border-ink bg-surface px-3 py-3">
              {tool}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
