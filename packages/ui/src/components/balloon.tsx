import { ReactNode } from "react";

const characters = {
  me: "Laurent Gagné",
  first_client: "Spazio Mesu",
} as const;

type Props = {
  children: ReactNode;
  who: keyof typeof characters;
};

export function Balloon({ children, who }: Props) {
  return (
    <div className="relative inline-block">
      <p className="border-3 border-ink bg-surface px-10 py-6 text-center rounded-[50%]">
        <span className="sr-only">{characters[who]}: </span>
        {children}
      </p>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 20"
        className="absolute top-full h-6 w-7 left-1/3 -mt-1"
      >
        <path
          d="M2 0 L8 18 L18 0"
          fill="var(--color-surface)"
          stroke="var(--color-ink)"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}
