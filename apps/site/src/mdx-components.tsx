import type { MDXComponents } from "mdx/types";
import { Balloon, Caption, ComicPage, Halftone, Panel } from "@portfolio/ui";

const components = {
  Balloon,
  Caption,
  ComicPage,
  Halftone,
  Panel,
  h1: ({ children }) => (
    <h1 className="mb-6 font-display text-display">{children}</h1>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}

export const dynamicaParams = false;
