import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ComicPage } from "./comic-page";

describe("ComicPage", () => {
  it("schema B: la prima vignetta è larga 4, la seconda 2", () => {
    const { container } = render(
      <ComicPage layout="B">
        <p>uno</p>
        <p>due</p>
      </ComicPage>,
    );
    const cells = container.querySelectorAll("section > div");
    expect(cells[0]).toHaveClass("md:col-span-4");
    expect(cells[1]).toHaveClass("md:col-span-2");
  });

  it("schema D: la prima vignetta è alta due righe", () => {
    const { container } = render(
      <ComicPage layout="D">
        <p>uno</p>
        <p>due</p>
        <p>tre</p>
      </ComicPage>,
    );
    const cells = container.querySelectorAll("section > div");
    expect(cells[0]).toHaveClass("md:row-span-2");
  });

  it("una vignetta in più dello schema va a tutta larghezza", () => {
    const { container } = render(
      <ComicPage layout="A">
        <p>uno</p>
        <p>due</p>
      </ComicPage>,
    );
    const cells = container.querySelectorAll("section > div");
    expect(cells[1]).toHaveClass("md:col-span-6");
  });

  it("dentro ogni cella c'è la sua vignetta", () => {
    render(
      <ComicPage layout="C">
        <p>uno</p>
        <p>due</p>
        <p>tre</p>
      </ComicPage>,
    );
    expect(screen.getByText("due")).toBeInTheDocument();
  });
});
