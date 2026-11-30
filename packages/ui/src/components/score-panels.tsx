import { scoreTotal, type Section } from "../score";

type Props = {
  sections: Section[];
};

export function ScorePanels({ sections }: Props) {
  const total = scoreTotal(sections);

  return (
    <div className="">
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {sections.map((s) => (
          <li key={s.label} className="border-3 border-ink bg-surface p-3">
            <p className="text-sm font-bold tabul">
              {s.points === null ? "N/A" : `${s.points}/${s.max}`}
            </p>
            <p className="font-display text-lg tabular-nums">{s.label}</p>
            <div aria-hidden="true" className="mt-2 h-3 border-2 border-ink">
              <div
                className="h-full origin-left animate-fill bg-data-1"
                style={{
                  width: `${s.points === null ? 0 : (s.points / s.max) * 100}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex items-baseline gap-3">
        <span className="text-sm font-bold">Voto totale</span>
        <span className="font-display text-title">
          {total === null ? "N/A" : total}
        </span>
      </p>
    </div>
  );
}
