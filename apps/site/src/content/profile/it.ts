import type { Profile } from "../profile";

export const profile: Profile = {
  role: "Sviluppatore full stack junior e data analyst.",
  status: "Cagliari | disponibile a trasferirmi | cerco il primo lavoro",
  summary:
    "Sviluppo siti e applicazioni con React e Next.js, e analizzo dati con Python. Questo sito l'ho progettato e scritto io. Per il referendum del 2026 ho consegnato 15 grafici a un cliente di Cagliari. Cerco il mio primo lavoro come full stack junior, a Cagliari o altrove.",
  jobs: [
    {
      when: "Mar 2026",
      title: "Analisi dati per Spazio Mesu, Cagliari",
      text: "Ho trovato e ripulito i dati del referendum 2026 a Cagliari. Ho consegnato 15 grafici, tra cui una mappa del voto edificio per edificio, per la pagina Instagram del cliente.",
      link: {
        label: "Il post su Instagram",
        href: "https://www.instagram.com/p/DWWlBIPCPXw/",
      },
    },
    {
      when: "Dic 2022 - Mag 2023",
      title: "Stage frontend in Accenture",
      text: "Ho sviluppato componenti in React e TypeScript per il CRM di un cliente enterprise, collegandoli alle API. Ho lavorato in un team Agile e discusso le nuove funzionalità con il cliente.",
    },
  ],
  education: [
    {
      when: "Set 2026 - Nov 2026",
      title: "Data Scientist associato in Python - DataCamp",
      text: "Ho acquisito competenze di machine learning.",
      link: {
        label: "Attestato di completamento",
        href: "https://www.datacamp.com/completed/statement-of-accomplishment/track/f74c6f95479e201b7da7f5982e05211f4281de3a?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      },
    },
    {
      when: "Ago 2026",
      title: "Data Analyst in Python - DataCamp",
      text: "Ho acquisito competenze di manipolazione, analisi e visualizzazione dei dati.",
      link: {
        label: "Attestato di completamento",
        href: "https://www.datacamp.com/completed/statement-of-accomplishment/track/55f615ec81af4a4c09fbcd625694fe4cb550e1f3?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      },
    },
    {
      when: "Dic 2024 - Mar 2025",
      title: "Microsoft Developer - Generation Italy",
      text: "Sviluppo .NET",
    },
    {
      when: "Apr 2022 - Nov 2022",
      title: "Full Stack Developer - Develhope",
      text: "Sviluppo full stack con JavaScript, TypeScript, React, Node.js ed Express. Progetto finale realizzato in team.",
    },
    {
      when: "Set 2015 - Giu 2021",
      title: "Liceo Classico Siotto Pintor",
      text: "Diploma di maturità classica.",
    },
  ],
  tools: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "C# e .NET",
    "SQL",
    "Python",
    "pandas",
    "Git e GitHub",
    "Test automatici",
  ],
  languages: [
    "Italiano (madrelingua)",
    "Inglese (C1)",
    "Francese (A2)",
    "Olandese (A1)",
  ],
};
