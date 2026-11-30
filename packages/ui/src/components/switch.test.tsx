import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./switch";

describe("Switch", () => {
  it("è un interruttore con il suo nome, spento all'inizio", () => {
    render(<Switch>Basso stimolo</Switch>);
    const sw = screen.getByRole("switch");
    expect(sw).not.toBeChecked();
  });

  it("si accende al clic e lo dice a onChange", () => {
    const onChange = vi.fn();
    render(<Switch onChange={onChange}>Basso stimolo</Switch>);
    const sw = screen.getByRole("switch", { name: "Basso stimolo" });
    fireEvent.click(sw);
    expect(sw).toBeChecked();
    expect(onChange).toHaveBeenCalledWith(true);
  });
});
