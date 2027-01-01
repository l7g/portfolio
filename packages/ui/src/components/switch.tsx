"use client";
import { ReactNode } from "react";
import {
  SwitchField,
  SwitchButton,
  type SwitchFieldProps,
} from "react-aria-components";
type Props = Omit<SwitchFieldProps, "children"> & {
  children: ReactNode;
};

export function Switch({ children, ...rest }: Props) {
  return (
    <SwitchField {...rest}>
      <SwitchButton className="group inline-flex items-center gap-2 text-sm text-ink-soft min-h-6">
        <span className="flex w-9 items-center border-2 border-ink bg-surface p-0.5 group-data-selected:bg-accent group-data-focus-visible:outline-3 group-data-focus-visible:outline-offset-2 group-data-focus-visible:outline-ink">
          <span className="size-3.5 bg-ink transition-transform group-data-selected:translate-x-3.5"></span>
        </span>
        {children}
      </SwitchButton>
    </SwitchField>
  );
}
