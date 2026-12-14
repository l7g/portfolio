import "server-only";
import { SectionSlug } from "./sections";
import { Locale } from "@/app/[lang]/dictionaries";

type Piece = {
  slug: string;
  section: SectionSlug;
  date: string; // "2027-01-02": anno-mese-giorno, si formatta da solo
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
};

export const pieces: Piece[] = [
  {
    slug: "notizia-virale",
    section: "investigations",
    date: "2027-01-02",
    title: {
      it: "Una notizia virale, verificata sui dati",
      en: "A viral story, checked against the data",
    },
    summary: {
      it: "Cosa dice il comuinicato e cosa dicono i numeri.",
      en: "What the press release says, and what the number say.",
    },
  },
  {
    slug: "primo-verdetto",
    section: "reviews",
    date: "2026-12-29",
    title: {
      it: "20 giorni di Cities Skylines: 2",
      en: "20 days of Cities Skylines: 2",
    },
    summary: {
      it: "Un grande titolo, testato per 469 ore.",
      en: "A promising title, tested for 469 hours.",
    },
  },
  {
    slug: "redazione",
    section: "projects",
    date: "2026-12-20",
    title: {
      it: "Come lavora la nostra Redazione?",
      en: "What is our work ethic here at NAME?",
    },
    summary: {
      it: "Fonti, dataset e metodo aperti a tutti.",
      en: "Sources, datasets, and methods open to everyone.",
    },
  },
];

export const piecesBySection = (section: SectionSlug) =>
  pieces.filter((p) => p.section === section);

export const findPiece = (section: SectionSlug, slug: string) =>
  pieces.find((p) => p.section === section && p.slug === slug);
