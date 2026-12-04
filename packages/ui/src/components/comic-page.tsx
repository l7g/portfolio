import { Children, ReactNode } from "react";
import { layouts, type LayoutName } from "../layouts";

const colSpans = {
  2: "md:col-span-2",
  4: "md:col-span-4",
  6: "md:col-span-6",
} as const;

type Props = {
  layout: LayoutName;
  children: ReactNode;
};

export function ComicPage({ layout, children }: Props) {
  const slots = layouts[layout];
  return (
    <section className="grid auto-rows-[minmax(10rem,auto)] grid-cols-1 gap-4 md:grid-cols-6">
      {Children.toArray(children).map((child, i) => {
        const slot = slots[i] ?? { cols: 6 };
        const rows = slot?.rows === 2 ? "md:row-span-2" : "";
        return (
          <div
            key={i}
            className={`grid scroll-rise ${colSpans[slot.cols]} ${rows}`}
          >
            {child}
          </div>
        );
      })}
    </section>
  );
}
