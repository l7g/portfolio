import { describe, expect, it } from "vitest";
import { topN, type Item } from "./ranking";

const items: Item[] = [
  {
    label: "Marina",
    value: 48.2,
  },
  {
    label: "Pirri",
    value: 61.5,
  },
  {
    label: "Castello",
    value: 50.8,
  },
];

describe("topN", () => {
  it("mette prima il valore più alto", () => {
    expect(topN(items, 2).map((i) => i.label)).toEqual(["Pirri", "Castello"]);
  });
  it("non cambia la lista originale", () => {
    topN(items, 2);
    expect(items.map((i) => i.label)).toEqual(["Marina", "Pirri", "Castello"]);
  });
  it("se n è più grande della lista, le restituisce tutte", () => {
    expect(topN(items, 10)).toHaveLength(3);
  });
  it("a pari valore, ordina alfabeticamente", () => {
    const tie: Item[] = [
      { label: "Villanova", value: 50 },
      { label: "Bonaria", value: 50 },
    ];
    expect(topN(tie, 2)[0]?.label).toBe("Bonaria");
  });
});
