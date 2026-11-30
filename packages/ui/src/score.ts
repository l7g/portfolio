export type Section = {
  label: string;
  points: number | null; // null = N/A
  max: number;
};

export function scoreTotal(sections: Section[]): number | null {
  let points = 0;
  let max = 0;
  for (const section of sections) {
    if (section.points === null) continue;
    points += section.points;
    max += section.max;
  }
  if (max === 0) return null;
  return Math.round((points / max) * 100);
}
