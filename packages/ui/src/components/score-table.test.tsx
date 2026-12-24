import { describe, expect, it } from "vitest";
import { ScoreTable } from "..";
import { render, screen } from "@testing-library/react";

describe("ScoreTable", () => {
  it("una riga per sezione, con N/A dove non si applica", () => {
    render(
      <ScoreTable
        sections={[
          { label: "Gameplay", points: 18, max: 25 },
          { label: "Narrativa", points: null, max: 15 },
        ]}
      />,
    );
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(2); // una riga per sezione
    expect(screen.getByText("18/25")).toBeInTheDocument(); // i punti di Gameplay
    expect(screen.getByText("N/A")).toBeInTheDocument(); // la sezione che non si applica
    expect(screen.queryByText("Voto totale")).not.toBeInTheDocument();
  });
});
