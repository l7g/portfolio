"use client";

import { ToggleButton, ToggleButtonGroup } from "react-aria-components";

type Option = {
  id: string;
  label: string;
};

type Props = {
  label: string;
  options: Option[];
  value: string;
  onChange: (id: string) => void;
};

const focus =
  "data-focus-visible:outline-3 data-focus-visible:outline-offset-2 data-focus-visible:outline-ink";

export function ChoiceGroup({ label, options, value, onChange }: Props) {
  return (
    <ToggleButtonGroup
      aria-label={label}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={[value]}
      onSelectionChange={(keys) => onChange(String([...keys][0]))}
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => (
        <ToggleButton
          key={option.id}
          id={option.id}
          className={`border-3 border-ink bg-surface px-4 py-2 font-bold outline-none data-selected:bg-accent ${focus}`}
        >
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
