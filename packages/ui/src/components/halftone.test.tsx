import { describe, expect, it } from "vitest";
import { Halftone } from "./halftone";
import { render } from "@testing-library/react";

describe("Halftone", () => {
  it("è nascosto ai lettori di schermo", () => {
    const { container } = render(<Halftone />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("con colour warm usa la malva", () => {
    const { container } = render(<Halftone colour="warm" />);
    expect(container.firstChild).toHaveClass("text-data-2");
  });
});
