import { ReactNode } from "react";

const positions = {
  "top-right": "top-0 right-0 border-b-3 border-l-3",
  "bottom-left": "bottom-0 left-0 border-t-3 border-r-3",
} as const;

type Props = {
  children: ReactNode;
  position?: keyof typeof positions;
};

export function Caption({ children, position = "top-right" }: Props) {
  return (
    <div
      className={`absolute z-10 max-w-[70%] border-ink bg-accent px-3 py-1 text-sm font-bold ${positions[position]}`}
    >
      {children}
    </div>
  );
}
