import { type Section } from "../score";

type Props = {
  sections: Section[];
};

export function ScoreTable({ sections }: Props) {
  return (
    <ol className="space-y-3">
      {sections.map((s) => (
        <li
          key={s.label}
          className="grid grid-cols-[11rem_1fr_3.5rem] items-center gap-3"
        >
          <span className="font-display text-lg tabular-nums">{s.label}</span>
          <div aria-hidden="true" className="h-5 bg-line">
            {s.points !== null && (
              <div
                className="h-full origin-left animate-fill bg-data-1"
                style={{
                  width: `${s.points === null ? 0 : (s.points / s.max) * 100}%`,
                }}
              />
            )}
          </div>
          <span className="text-right font-bold tabular-nums">
            {s.points === null ? "N/A" : `${s.points}/${s.max}`}
          </span>
        </li>
      ))}
    </ol>
  );
}
