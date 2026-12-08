import {
  Locales,
  type Dictionary,
  type Locale,
} from "@/app/[lang]/dictionaries";
import { Halftone, Stamp } from "@portfolio/ui";
import Link from "next/link";

type Props = {
  lang: Locale;
  text: Dictionary["cover"];
  latestReview: string | null;
};

const focus =
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Cover({ lang, text, latestReview }: Props) {
  return (
    <div className="flex h-full flex-col border-3 border-ink bg-paper">
      <header className="flex border-b-3 border-ink">
        <p className="flex w-20 flex-none flex-col items-center justify-center border-r-3 border-ink p-2 text-sm font-bold">
          <span>N.</span>
          <span className="font-display text-title font-black">1</span>
          <span>{text.issueMonth}</span>
        </p>
        <div className="relative min-w-0 flex-1 bg-accent px-4 pt-2 pb-1">
          <p className="pr-24 text-sm font-bold">
            {text.jobPosition} · {text.edition}
          </p>
          {/* <h1 className="font-display text-title font-black uppercase md:text-display">
            {text.firstName}
            <br />
            {text.lastName}
          </h1> */}
          {/* Nome da cambiare */}
          <h1 className="font-display text-title font-black uppercase md:text-display">
            Mario
            <br />
            Rossi
          </h1>
        </div>
        <nav
          aria-label={text.editionLabel}
          className="absolute top-2 right-2 flex border-3 border-ink text-sm"
        >
          {Locales.map((l) => (
            <Link
              key={l}
              href={`/${l}`}
              hrefLang={l}
              aria-current={l === lang ? "page" : undefined}
              className={`px-2 py-1 font-bold uppercase ${focus} ${l === lang ? "bg-ink text-paper" : "bg-surface"}`}
            >
              {l}
            </Link>
          ))}
        </nav>
      </header>

      <div className="relative flex-1 bg-data-1">
        <Halftone />
        <div className="absolute top-5 left-4">
          <Stamp>{text.firstClient}</Stamp>
        </div>
        <div className="absolute top-1/4 right-4">
          <Stamp tone="accent" tilt="right" delay="second">
            {text.reviewTitle}
            <strong className="block font-display text-lg uppercase">
              {latestReview ?? text.comingSoon}
            </strong>
          </Stamp>
        </div>
        <div className="absolute top-1/2 left-4">
          <Stamp delay="third">
            <Link href={`/${lang}/cv`} className={`underline ${focus}`}>
              {text.cvLink}
            </Link>
          </Stamp>
        </div>
        <div className="absolute bottom-6 left-4">
          <Stamp tone="ink" delay="other">
            {text.earlyAccess}: {text.aboutMeTitle}
          </Stamp>
        </div>
      </div>
      <footer className="border-t-3 border-ink py-2 pl-4 font-bold">
        {text.location} | {text.price}
      </footer>
    </div>
  );
}
