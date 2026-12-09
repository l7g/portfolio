export type District = {
  name: string;
  turnout: number;
  yes: number;
  no: number;
};

export const referendum: { source: string | null; districts: District[] } = {
  source: null,
  districts: [
    { name: "Castello", turnout: 58.1, yes: 44.0, no: 56.0 },
    { name: "Marina", turnout: 51.3, yes: 47.2, no: 52.8 },
    { name: "Stampace", turnout: 55.6, yes: 45.9, no: 54.1 },
    { name: "Villanova", turnout: 60.2, yes: 42.7, no: 57.3 },
    { name: "Bonaria", turnout: 62.4, yes: 49.5, no: 50.5 },
    { name: "San Benedetto", turnout: 59.8, yes: 48.1, no: 51.9 },
    { name: "Genneruxi", turnout: 64.0, yes: 52.3, no: 47.7 },
    { name: "Is Mirrionis", turnout: 43.5, yes: 55.8, no: 44.2 },
    { name: "Sant'Avendrace", turnout: 41.9, yes: 54.6, no: 45.4 },
    { name: "Pirri", turnout: 49.7, yes: 53.1, no: 46.9 },
    { name: "Monte Urpinu", turnout: 63.1, yes: 50.9, no: 49.1 },
    { name: "La Vega", turnout: 52.4, yes: 51.4, no: 48.6 },
  ],
};
