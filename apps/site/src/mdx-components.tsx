import type { MDXComponents } from "mdx/types";
import { Balloon, Caption, ComicPage, Halftone, Panel } from "@portfolio/ui";
import { ReferendumChart } from "./components/referendum-chart";

const components = {
  Balloon,
  Caption,
  ComicPage,
  Halftone,
  Panel,
  ReferendumChart,
  h1: ({ children }) => (
    <h1 className="mb-6 font-display text-display">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-10 border-b-3 border-ink font-display text-title">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-display text-title font-black uppercase">{children}</h3>
  ),
  ul: ({ children }) => (
    <ul className="list-disc space-y-2 pl-6">{children}</ul>
  ),
  a: ({ children, href }) => (
    <a href={href} className="font-bold underline">
      {children}
    </a>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
