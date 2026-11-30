"use client";

import { Switch } from "@portfolio/ui";

type Props = {
  label: string;
};

export function CalmToggle({ label }: Props) {
  return (
    <Switch
      onChange={(isOn) =>
        document.documentElement.toggleAttribute("data-calm", isOn)
      }
    >
      {label}
    </Switch>
  );
}
