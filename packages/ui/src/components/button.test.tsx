import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("è un pulsante con il suo testo", () => {
    render(<Button>I am a button</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("chiama onPress quando lo premi", () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>I am a button</Button>);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("primary è canarina", () => {
    render(<Button variant="primary">I am a button</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-accent");
  });
});
