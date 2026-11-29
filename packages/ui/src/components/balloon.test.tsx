import { render, screen } from "@testing-library/react";
import { Balloon } from "./balloon";
import { describe, expect, it } from "vitest";

describe("Balloon", () => {
  it("dice al lettore di schermo chi parla", () => {
    render(<Balloon who="me">Ciao!</Balloon>);
    const balloon = screen.getByText("Ciao!");
    expect(balloon).toHaveTextContent("Laurent Gagné: Ciao!");
  });
});
