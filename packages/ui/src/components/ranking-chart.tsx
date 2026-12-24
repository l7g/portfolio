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
  const top = Math.max(...items.map((i) => i.value));
  return (
    <ol className="space-y-2">
      {items.map((item, index) => (
        // key = posizione, non nome: le righe restano ferme e la larghezza scorre.
        // con key={item.label} React sposta i <li> nel DOM e la transizione non parte.
        <li key={index} className="space-y-1">
          <div className="flex justify-between gap-3">
            <span>{item.label}</span>
            <span className="font-bold tabular-nums">
              {percent.format(item.value)}
            </span>
          </div>
          <div aria-hidden="true" className="h-3 bg-line">
            <div
              className={`h-full transition-[width] duration-500 ${item.value === top ? "bg-data-2" : "bg-data-1"}`}
              style={{ width: `${item.value}%` }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
