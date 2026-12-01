import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Stamp } from "./stamp";

describe("Stamp", () => {
  it("senza props è chiaro, inclinato a sinistra e animato", () => {
    render(<Stamp>Ultima ora!</Stamp>);
    const stamp = screen.getByText("Ultima ora!");
    expect(stamp).toHaveClass("bg-paper", "-rotate-3", "animate-stamp");
  });

  it("tone e tilt cambiano colore e inclinazione", () => {
    render(
      <Stamp tone="ink" tilt="right">
        Edizione speciale
      </Stamp>,
    );
    const stamp = screen.getByText("Edizione speciale");
    expect(stamp).toHaveClass("bg-ink", "text-paper", "rotate-3");
  });
});
