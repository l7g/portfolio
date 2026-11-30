import { describe, expect, it } from "vitest";
import { scoreTotal, Section } from "./score";

describe("scoreTotal", () => {
  it("tutto al massimo fa 100", () => {
    const section: Section[] = [
      { label: "Gameplay", points: 25, max: 25 },
      { label: "Audio", points: 10, max: 10 },
    ];
    expect(scoreTotal(section)).toBe(100);
  });
  it("una sezione N/A non conta nel massimo", () => {
    const section: Section[] = [
      { label: "Gameplay", points: 20, max: 25 },
      { label: "Narrativa", points: null, max: 15 },
      { label: "Direzione artistica", points: 12, max: 15 },
      { label: "Audio", points: 8, max: 10 },
      { label: "Longevità", points: 10, max: 15 },
      { label: "Tecnica", points: 9, max: 10 },
      { label: "Accessibilità", points: 7, max: 10 },
    ];
    expect(scoreTotal(section)).toBe(78);
  });
  it("tutte N/A: nessun voto", () => {
    const section: Section[] = [{ label: "Audio", points: null, max: 10 }];
    expect(scoreTotal(section)).toBeNull();
  });

  it("zero punti non è N/A", () => {
    const section: Section[] = [{ label: "Audio", points: 0, max: 10 }];
    expect(scoreTotal(section)).toBe(0);
  });
});
