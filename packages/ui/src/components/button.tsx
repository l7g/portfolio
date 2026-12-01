"use client";

import { Button as AriaButton, type ButtonProps } from "react-aria-components";

const variants = {
  primary: "bg-accent",
  secondary: "bg-surface",
} as const;

type Props = ButtonProps & {
  variant?: keyof typeof variants;
};

const focusClasses =
  "data-focus-visible:outline-3 data-focus-visible:outline-offset-2 data-focus-visible:outline-ink";

const pressed = "data-pressed:translate-y-0.5";

const disabled = "data-disabled:opacity-50";

export function Button({ variant = "secondary", ...rest }: Props) {
  return (
    <AriaButton
      {...rest}
      className={`border-3 border-ink px-4 py-2 font-bold text-ink outline-none ${focusClasses} ${pressed} ${disabled} ${variants[variant]}`}
    />
  );
}
