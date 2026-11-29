import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Panel } from "./panel";

describe("Panel", () => {
  it("mostra il contenuto", () => {
    render(<Panel>Cagliari, 2023</Panel>);
    const panel = screen.getByRole("figure");
    expect(panel).toHaveTextContent("Cagliari, 2023");
  });

  it("senza fondo usa la carta", () => {
    render(<Panel>Remoto, 2023</Panel>);
    const panel = screen.getByRole("figure");
    expect(panel).toHaveClass("bg-surface");
  });

  it("con fondo freddo usa la lavanda", () => {
    render(<Panel bg="cool">Remoto, 2025</Panel>);
    const panel = screen.getByRole("figure");
    expect(panel).toHaveClass("bg-fill-cool");
  });
});
