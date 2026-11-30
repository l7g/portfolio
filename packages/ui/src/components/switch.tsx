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
      <SwitchButton className="group inline-flex items-center gap-3 font-bold">
        <span className="flex w-11 items-center border-3 border-ink bg-surface p-0.5 group-data-selected:bg-accent group-data-focus-visible:outline-3 group-data-focus-visible:outline-offset-2 group-data-focus-visible:outline-ink">
          <span className="size-5 bg-ink transition-transform group-data-selected:translate-x-3.5"></span>
        </span>
        {children}
      </SwitchButton>
    </SwitchField>
  );
}
