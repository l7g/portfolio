import Link from "next/link";
import {
  Locales,
  type Dictionary,
  type Locale,
} from "@/app/[lang]/dictionaries";

type Props = { lang: Locale; text: Dictionary["site"] };

export function SiteFooter({ lang, text }: Props) {
  return (
    <footer className="mt-auto border-t-3 border-ink bg-surface print:hidden">
      <div className="mx-auto flex max-w-grid flex-wrap items-center justify-between gap-4 px-6 py-7">
        <p>
          <Link href={`/${lang}/about`} className="font-bold underline">
            {text.footer}
          </Link>
        </p>
        <nav aria-label={text.langLabel} className="flex gap-3">
          {Locales.map((l) => (
            <Link
              key={l}
              href={`/${l}`}
              hrefLang={l}
              aria-current={l === lang ? "page" : undefined}
              className="font-bold uppercase underline aria-[current=page]:no-underline"
            >
              {l}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
