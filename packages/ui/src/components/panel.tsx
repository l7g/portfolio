import { ReactNode } from "react";

const bgs = {
  paper: "bg-surface",
  cool: "bg-fill-cool",
  warm: "bg-fill-warm",
} as const;

type Props = {
  children: ReactNode;
  bg?: keyof typeof bgs;
};

export function Panel({ children, bg = "paper" }: Props) {
  return (
    <figure
      className={`relative overflow-hidden border-3 border-ink p-6 ${bgs[bg]}`}
    >
      {children}
    </figure>
  );
}
