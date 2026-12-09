"use client";

import type { Locale } from "@/app/[lang]/dictionaries";
import { referendum } from "@/content/referendum";
import { Caption, ChoiceGroup, RankingChart, topN } from "@portfolio/ui";
import { useState } from "react";

const labels = {
  it: {
    by: "Classifica per",
    turnout: "Affluenza",
    yes: "Sì",
    no: "No",
    example: "Dati di esempio",
  },
  en: {
    by: "Ranking by",
    turnout: "Turnout",
    yes: "Yes",
    no: "No",
    example: "Sample data",
  },
};

type View = "turnout" | "yes" | "no";

export function ReferendumChart({ lang }: { lang: Locale }) {
  const [view, setView] = useState<View>("turnout");
  const t = labels[lang];
  const items = topN(
    referendum.districts.map((i) => ({ label: i.name, value: i[view] })),
    10,
  );

  return (
    <div className="space-y-4 pt-8">
      <Caption>{referendum.source ?? t.example}</Caption>
      <ChoiceGroup
        label={t.by}
        options={[
          { id: "turnout", label: t.turnout },
          { id: "yes", label: t.yes },
          { id: "no", label: t.no },
        ]}
        value={view}
        onChange={(id) => setView(id as View)}
      />
      <RankingChart items={items} locale={lang} />
    </div>
  );
}
