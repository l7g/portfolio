import { describe, expect, it } from "vitest";
import { ScorePanels } from "./score-panels";
import { render, screen } from "@testing-library/react";

describe("ScorePanels", () => {
  it("mostra N/A e il totale riproporzionato", () => {
    render(
      <ScorePanels
        sections={[
          { label: "Gameplay", points: 18, max: 25 },
          { label: "Narrativa", points: null, max: 15 },
        ]}
      />,
    );
    expect(screen.getByText("N/A")).toBeInTheDocument();
    expect(screen.getByText("18/25")).toBeInTheDocument();
    expect(screen.getByText("72")).toBeInTheDocument();
  });
});
