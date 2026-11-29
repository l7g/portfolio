const colours = {
  ink: "text-ink",
  cool: "text-data-1",
  warm: "text-data-2",
} as const;

type Props = {
  colour?: keyof typeof colours;
};

export function Halftone({ colour = "ink" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`halftone pointer-events-none absolute inset-0 ${colours[colour]}`}
    ></div>
  );
}
