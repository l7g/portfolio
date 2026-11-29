import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Caption } from "./caption";

describe("Caption", () => {
  it("è gialla e, senza position, sta in alto a destra", () => {
    render(<Caption>Ci fu una volta</Caption>);
    const caption = screen.getByText("Ci fu una volta");
    expect(caption).toHaveClass("bg-accent", "top-0", "right-0");
  });
});
