import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laboratorio",
  robots: {
    index: false,
    follow: true,
  },
};

const colors = [
  { name: "paper", role: "bg", className: "bg-paper" } /* TODO gli altri 9 */,
];

export default function Lab() {
  return (
    <main className="p-8">
      {/* TODO: titolo */}
      {/* TODO: griglie dei colori */}
      {/* TODO: un p per ciascuna delle 5 misure*/}
    </main>
  );
}
