export type Slot = {
  cols: 2 | 4 | 6;
  rows?: 2;
};

export type LayoutName = "A" | "B" | "C" | "D" | "E" | "F";

export const layouts: Record<LayoutName, Slot[]> = {
  A: [{ cols: 6 }],
  B: [{ cols: 4 }, { cols: 2 }],
  C: [{ cols: 2 }, { cols: 2 }, { cols: 2 }],
  D: [{ cols: 4, rows: 2 }, { cols: 2 }, { cols: 2 }],
  E: [{ cols: 4 }, { cols: 2 }, { cols: 2 }, { cols: 4 }],
  F: [{ cols: 6 }, { cols: 6 }],
};
