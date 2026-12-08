export type Item = {
  label: string;
  value: number;
};

export function topN(items: Item[], n: number): Item[] {
  return [...items]
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label))
    .slice(0, n);
}
