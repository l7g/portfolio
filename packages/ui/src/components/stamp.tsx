import { ReactNode } from "react";

const tones = {
  paper: "bg-paper text-ink",
  accent: "bg-accent text-ink",
  ink: "bg-ink text-paper",
} as const;

const tilts = {
  left: "-rotate-3",
  right: "rotate-3",
} as const;

const delays = {
  first: "[animation-delay:200ms]",
  second: "[animation-delay:450ms]",
  third: "[animation-delay:700ms]",
  other: "[animation-delay:875ms]",
} as const;

type Props = {
  children: ReactNode;
  tone?: keyof typeof tones;
  tilt?: keyof typeof tilts;
  delay?: keyof typeof delays;
};

export function Stamp({
  children,
  tone = "paper",
  tilt = "left",
  delay = "first",
}: Props) {
  return (
    <p
      className={`max-w-56 animate-stamp border-3 border-ink px-3 py-2 font-bold ${tones[tone]} ${tilts[tilt]} ${delays[delay]}`}
    >
      {children}
    </p>
  );
}
