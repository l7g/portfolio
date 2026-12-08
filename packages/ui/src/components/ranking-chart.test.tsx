import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RankingChart } from "./ranking-chart";

describe("RankingChart", () => {
  it("scrive il valore nel formato della lingua", () => {
    render(
      <RankingChart items={[{ label: "Pirri", value: 61.5 }]} locale="it" />,
    );
    expect(screen.getByText("61,5%")).toBeInTheDocument();
  });
  it("una riga per ogni voce, nello stesso ordine", () => {
    render(
      <RankingChart
        items={[
          { label: "Pirri", value: 61.5 },
          { label: "Marina", value: 48.2 },
        ]}
        locale="en"
      />,
    );
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveTextContent("Pirri");
  });
});
