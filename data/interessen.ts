import { tx } from "@/lib/sprache";

/** Was jemand gern macht, und welche Berufe dazu passen. Grobe Zuordnung zum Stöbern, kein Berufstest. */
export const INTERESSEN = [
  { id: "menschen", label: tx("Mit Menschen reden", "Talking with people") },
  { id: "helfen", label: tx("Anderen helfen", "Helping others") },
  { id: "bauen", label: tx("Bauen und reparieren", "Building and fixing things") },
  { id: "draussen", label: tx("Draußen sein", "Being outdoors") },
  { id: "computer", label: tx("Am Computer tüfteln", "Tinkering on the computer") },
  { id: "gestalten", label: tx("Gestalten und ausprobieren", "Designing and trying things out") },
  { id: "planen", label: tx("Planen und rechnen", "Planning and calculating") },
  { id: "unterwegs", label: tx("Unterwegs sein", "Being on the move") },
] as const;

export type Interesse = (typeof INTERESSEN)[number]["id"];

export const BERUF_INTERESSEN: Record<string, Interesse[]> = {
  pflegefachkraft: ["helfen", "menschen"],
  "medizinische-fachangestellte": ["helfen", "planen"],
  erzieher: ["menschen", "gestalten", "helfen"],
  lehrer: ["menschen", "helfen", "planen"],
  physiotherapeut: ["helfen", "menschen"],
  notfallsanitaeter: ["helfen", "unterwegs"],
  industriemechaniker: ["bauen", "planen"],
  "kfz-mechatroniker": ["bauen", "computer"],
  berufskraftfahrer: ["unterwegs"],
  "elektroniker-energie-gebaeudetechnik": ["bauen", "unterwegs", "computer"],
  tischler: ["bauen", "gestalten"],
  landwirt: ["draussen", "bauen"],
  steuerfachangestellte: ["planen", "computer"],
  "kaufmann-bueromanagement": ["planen", "computer"],
  bankkaufmann: ["planen", "menschen"],
  personaldienstleistungskaufmann: ["menschen", "planen"],
  rechtsanwaltsfachangestellte: ["planen"],
  immobilienkaufmann: ["menschen", "unterwegs", "planen"],
  softwareentwickler: ["computer", "gestalten"],
  "fachinformatiker-systemintegration": ["computer", "helfen"],
  grafikdesigner: ["gestalten", "computer"],
  mediengestalter: ["gestalten", "computer"],
  einzelhandelskaufmann: ["menschen"],
  friseur: ["menschen", "gestalten"],
  koch: ["gestalten", "planen"],
  tourismuskaufmann: ["menschen", "planen", "unterwegs"],
  hotelfachmann: ["menschen", "planen"],
  maurer: ["bauen", "draussen"],
  "maler-lackierer": ["gestalten", "bauen", "draussen"],
  "anlagenmechaniker-shk": ["bauen", "unterwegs", "helfen"],
  "fachkraft-lagerlogistik": ["planen", "bauen"],
  polizeivollzugsbeamter: ["helfen", "unterwegs", "draussen"],
  industriekaufmann: ["planen", "computer"],
  "zahnmedizinische-fachangestellte": ["helfen", "menschen"],
  "fachinformatiker-anwendungsentwicklung": ["computer", "planen"],
};
