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
});
