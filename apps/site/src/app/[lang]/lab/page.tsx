import { Balloon, Button, Caption, Panel, ScorePanels } from "@portfolio/ui";
import { CalmToggle } from "@/components/calm-toggle";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laboratory",
  robots: {
    index: false,
    follow: true,
  },
};

const colors = [
  { name: "paper", role: "bg", className: "bg-paper" },
  { name: "surface", role: "surface", className: "bg-surface" },
  { name: "ink", role: "text", className: "bg-ink" },
  { name: "ink-soft", role: "secondary-text", className: "bg-ink-soft" },
  { name: "line", role: "line", className: "bg-line" },
  { name: "accent", role: "actions", className: "bg-accent" },
  { name: "data-1", role: "data", className: "bg-data-1" },
  { name: "data-2", role: "data", className: "bg-data-2" },
  { name: "fill-cool", role: "comic bg", className: "bg-fill-cool" },
  { name: "fill-warm", role: "comic bg", className: "bg-fill-warm" },
];

export default function Lab() {
  return (
    <main className="p-8">
      <h1 className="font-display text-display font-black">Laboratory</h1>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {colors.map((c) => (
          <li key={c.name} className="border-3 border-ink bg-surface">
            <div className={`h-16 ${c.className}`} />
            <p className="p-2 text-sm">{c.name}</p>
            <p className="p-2 text-sm">{c.role}</p>
          </li>
        ))}
      </ul>
      <section className="mt-8">
        <h2 className="font-display text-title">Misure</h2>
        <p className="text-sm">text-sm: la vignetta parla piano</p>
        <p className="text-base">text-base: il testo normale della pagina</p>
        <p className="text-lg">text-lg: il testo largo della pagina</p>
        <p className="text-title">
          text-title: il testo dei titoli della pagina
        </p>
        <p className="text-display font-display">
          text-display: il testo di contenuto della pagina
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-title">Componenti</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Panel bg="cool">
            <Caption position="top-right">Cool cartoon</Caption>
            <div className="pt-10 pb-6">
              <Balloon who="me">Boh</Balloon>
            </div>
          </Panel>
          <Panel bg="warm">
            <Caption position="bottom-left">Warm cartoon</Caption>
          </Panel>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-title">Pulsanti</h2>
        <div className="mt-4 flex gap-4">
          <Button variant="primary">Leggi il numero</Button>
          <Button>Il CV</Button>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-title">Voto</h2>
        <CalmToggle label="Basso stimolo" />
        <ScorePanels
          sections={[
            { label: "Gameplay", points: 20, max: 25 },
            { label: "Narrativa", points: null, max: 15 },
            { label: "Audio", points: 8, max: 10 },
          ]}
        />
      </section>
    </main>
  );
}
