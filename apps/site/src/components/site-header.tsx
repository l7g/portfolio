import { Dictionary, Locale } from "@/app/[lang]/dictionaries";
import { CalmToggle } from "./calm-toggle";
import Link from "next/link";
import { sectionSlugs } from "@/content/sections";
import { NavLink } from "./nav-link";

type Props = {
  lang: Locale;
  text: Dictionary["site"];
};

export function SiteHeader({ lang, text }: Props) {
  return (
    <header className="border-b-3 border-ink bg-surface print:hidden">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:block focus:bg-accent focus:p-3 focus:font-bold"
      >
        {text.skip}
      </a>
      <div className="mx-auto flex max-w-grid flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href={`/${lang}`} className="font-display text-title font-black">
          {text.name}
        </Link>
        <nav
          aria-label={text.navLabel}
          className="flex flex-wrap gap-x-6 gap-y-2"
        >
          {sectionSlugs.map((s) => (
            <NavLink key={s} href={`/${lang}/${s}`}>
              {text.sections[s]}
            </NavLink>
          ))}
          <NavLink href={`/${lang}/about`}>{text.about}</NavLink>
        </nav>
        <CalmToggle label={text.calm} />
      </div>
    </header>
  );
}
