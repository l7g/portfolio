import type { Item } from "../ranking";

type Props = {
  items: Item[];
  locale: string;
};

export function RankingChart({ items, locale }: Props) {
  const percent = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "percent",
    maximumFractionDigits: 1,
  });
  return (
    <ol className="space-y-2">
      {items.map((item, index) => (
        // key = posizione, non nome: le righe restano ferme e la larghezza scorre.
        // con key={item.label} React sposta i <li> nel DOM e la transizione non parte.
        <li
          key={index}
          className="grid grid-cols-[7rem_1fr_4rem] items-center gap-3"
        >
          <span className="text-sm font-bold">{item.label}</span>
          <div aria-hidden="true" className="h-4 border-2 border-ink">
            <div
              className="h-full bg-data-1 transition-[width] duration-500"
              style={{ width: `${item.value}%` }}
            />
          </div>
          <span className="text-right text-sm tabular-nums">
            {percent.format(item.value)}
          </span>
        </li>
      ))}
    </ol>
  );
}
