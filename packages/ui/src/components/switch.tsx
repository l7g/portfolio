"use client";
import { ReactNode } from "react";
import {
  SwitchField,
  SwitchButton,
  type SwitchProps,
} from "react-aria-components";
type Props = Omit<SwitchProps, "children"> & {
  children: ReactNode;
};

export function Switch({ children, ...rest }: Props) {
  return (
    <SwitchField {...rest}>
      {" "}
      <SwitchButton className="group inline-flex items-center gap-3 font-bold">
        <span className="flex h-7 w-12 items-center border-3 border-ink bg-surface p-0.5 ">
          <span className="size-5 bg-ink transition-transform"></span>{" "}
          {/* fermo al 3.2 */}
        </span>
        {children}
      </SwitchButton>
    </SwitchField>
  );
}
