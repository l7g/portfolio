import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ChoiceGroup } from "./choice-group";

const options = [
  { id: "film", label: "Film" },
  { id: "serie", label: "Serie" },
];

describe("ChoiceGroup", () => {
  it("la scelta attuale risulta premuta", () => {
    render(
      <ChoiceGroup
        label="Mostra"
        options={options}
        value="film"
        onChange={() => {}}
      />,
    );
    expect(screen.getByRole("radio", { name: "Film" })).toBeChecked();
  });
  it("cliccando un'altra opzione, chiama onChange con il suo id", () => {
    const onChange = vi.fn();
    render(
      <ChoiceGroup
        label="Mostra"
        options={options}
        value="film"
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole("radio", { name: "Serie" }));
    expect(onChange).toHaveBeenCalledWith("serie");
  });
});
