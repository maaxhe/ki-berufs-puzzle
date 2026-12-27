import { tx } from "@/lib/sprache";

export type TaskCategory =
  | "routine"
  | "kreativ"
  | "sozial"
  | "analytisch"
  | "physisch";

/** Wo eine Aufgabe einsortiert wurde bzw. wird. */
export type Zuordnung = "ki" | "mensch";

export interface Task {
  id: string;
  title: string;
  description: string;
  /** 0–100: wie gut KI diese Aufgabe heute übernehmen kann (didaktischer Schätzwert). */
  kiEignung: number;
  category: TaskCategory;
  /** Ein Satz, warum der Wert so hoch oder niedrig ist – wird im Ergebnis gezeigt. */
  warum: string;
  /**
   * Markiert Aufgaben, bei denen die Faustregel "Verwaltung = KI, Beziehung =
   * Mensch" in die Irre führt – im Ergebnis als "Überraschend" gekennzeichnet
   * und in der Lehrkräfte-Ansicht als Diskussionsanlass genutzt.
   */
  ueberraschend?: boolean;
  /** Nur bei Studiengängen: Aufgabe aus dem Studium selbst oder aus dem Berufsalltag danach. */
  kontext?: "studium" | "beruf";
}

/** Verweis auf eine reale Datenquelle zur Automatisierbarkeit eines Berufs. */
export interface Quelle {
  label: string;
  url: string;
  /** Optionaler konkreter Vergleichswert aus dieser Quelle, z. B. "94 %". */
  wert?: string;
}

export type BerufKategorie =
  | "gesundheit-soziales"
  | "bildung-erziehung"
  | "technik-handwerk"
  | "bau-ausbau"
  | "logistik-sicherheit"
  | "buero-verwaltung"
  | "it-medien"
  | "handel-dienstleistung";

/**
 * Gemeinsame Form von Beruf und Studiengang: alles, was das Puzzle, die
 * Ergebnisauswertung und die Kartenliste brauchen, unabhängig davon, ob es
 * sich um einen Beruf oder einen Studiengang handelt.
 */
export interface PuzzleEinheit {
  slug: string;
  title: string;
  shortDescription: string;
  /** Alltagsbegriffe, die in der Suche zu dieser Einheit führen (z. B. „Arzt“ → Medizin). */
  suchbegriffe?: string[];
  /** 6–12 Tasks, Anzahl innerhalb einer Einheit einheitlich. */
  tasks: Task[];
  zukunftsausblick: string;
  /** Genau 3 kurze Tipps, was hier menschlich wichtig bleibt. */
  tippsMenschlich: [string, string, string];
  /** Reale Studien/Tools, an denen das Modell hier kalibriert ist. */
  quellen: Quelle[];
}

export interface Beruf extends PuzzleEinheit {
  kategorie: BerufKategorie;
}

export type StudiengangKategorie =
  | "technik-informatik"
  | "naturwissenschaft-medizin"
  | "wirtschaft-recht"
  | "geistes-sozialwissenschaft"
  | "interdisziplinaer";

export interface Studiengang extends PuzzleEinheit {
  kategorie: StudiengangKategorie;
}

export const STUDIENGANG_KATEGORIE_LABELS: Record<StudiengangKategorie, string> = {
  "technik-informatik": tx("Technik & Informatik", "Technology & computer science"),
  "naturwissenschaft-medizin": tx("Naturwissenschaft & Medizin", "Science & medicine"),
  "wirtschaft-recht": tx("Wirtschaft & Recht", "Business & law"),
  "geistes-sozialwissenschaft": tx("Geistes- & Sozialwissenschaft", "Humanities & social sciences"),
  interdisziplinaer: tx("Interdisziplinär", "Across disciplines"),
};

/** Anzeige-Reihenfolge der Kategorien auf der Studiengänge-Startseite. */
export const STUDIENGANG_KATEGORIE_REIHENFOLGE: StudiengangKategorie[] = [
  "technik-informatik",
  "naturwissenschaft-medizin",
  "wirtschaft-recht",
  "geistes-sozialwissenschaft",
  "interdisziplinaer",
];

/**
 * Fünf statt drei Stufen: Mit nur drei Stufen (niedrig/mittel/hoch) landete
 * fast jeder Beruf/Studiengang im breiten Mittelband und zeigte überall
 * "Gemischtes Bild" an, obwohl sich die Durchschnittswerte sichtbar
 * unterschieden – zu wenig Differenzierung für eine Vergleichsliste.
 */
export type RisikoStufe =
  | "eindeutig-mensch"
  | "eher-mensch"
  | "gemischt"
  | "eher-ki"
  | "eindeutig-ki";

/**
 * Sprechende Labels statt Prozentzahlen: Wie stark eine ganze
 * Einheit (Beruf/Studiengang) im Schnitt Richtung KI oder Mensch tendiert.
 * Ersetzt die früher direkt angezeigte Durchschnitts-Prozentzahl, die eine
 * Präzision vortäuschte, die die zugrunde liegenden Schätzwerte nicht haben.
 */
export const STUFE_TEXT: Record<RisikoStufe, string> = {
  "eindeutig-mensch": tx("Eindeutig menschlich geprägt", "Clearly human"),
  "eher-mensch": tx("Eher menschlich geprägt", "More human than AI"),
  gemischt: tx("Gemischtes Bild", "A mixed picture"),
  "eher-ki": tx("Eher KI-geprägt", "More AI than human"),
  "eindeutig-ki": tx("Eindeutig KI-geprägt", "Clearly AI"),
};

/** Zuordnung der Nutzer:innen: Task-ID -> Spalte. */
export type UserZuordnung = Record<string, Zuordnung>;

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  routine: "Routine",
  kreativ: tx("Kreativ", "Creative"),
  sozial: tx("Sozial", "Social"),
  analytisch: tx("Analytisch", "Analytical"),
  physisch: tx("Körperlich", "Physical"),
};

export const KATEGORIE_LABELS: Record<BerufKategorie, string> = {
  "gesundheit-soziales": tx("Gesundheit & Soziales", "Health & social care"),
  "bildung-erziehung": tx("Bildung & Erziehung", "Education & childcare"),
  "technik-handwerk": tx("Technik & Handwerk", "Technology & trades"),
  "bau-ausbau": tx("Bau & Ausbau", "Construction"),
  "logistik-sicherheit": tx("Logistik & Sicherheit", "Logistics & security"),
  "buero-verwaltung": tx("Büro & Verwaltung", "Office & administration"),
  "it-medien": tx("IT & Medien", "IT & media"),
  "handel-dienstleistung": tx("Handel & Dienstleistung", "Retail & services"),
};

/** Anzeige-Reihenfolge der Kategorien auf der Startseite. */
export const KATEGORIE_REIHENFOLGE: BerufKategorie[] = [
  "gesundheit-soziales",
  "bildung-erziehung",
  "technik-handwerk",
  "bau-ausbau",
  "logistik-sicherheit",
  "buero-verwaltung",
  "it-medien",
  "handel-dienstleistung",
];

/** Wiederverwendbare Verweise auf die zugrunde liegenden Studien. */
export const STANDARD_QUELLEN: Record<
  | "jobFuturomat"
  | "iabKurzbericht"
  | "freyOsborne"
  | "ilo"
  | "wef"
  | "iabBetriebe"
  | "eloundou"
  | "clioLegal",
  Quelle
> = {
  jobFuturomat: {
    label: tx("IAB Job-Futuromat – Substituierbarkeitspotenzial je Beruf", "IAB Job-Futuromat: how far each job in Germany could be automated (in German)"),
    url: "https://job-futuromat.iab.de/",
  },
  iabKurzbericht: {
    label:
      tx("IAB-Kurzbericht 5|2024 (Grienberger, Matthes & Paulus): Folgen des technologischen Wandels – Substituierbarkeitspotenziale 2022", "IAB brief report 5|2024 (Grienberger, Matthes & Paulus): effects of technological change, automation potential 2022 (in German)"),
    url: "https://job-futuromat.iab.de/content/text/kb2024-05.pdf",
  },
  freyOsborne: {
    label:
      tx("Frey & Osborne (2013): The Future of Employment – Wahrscheinlichkeit der Computerisierung, Oxford Martin School", "Frey & Osborne (2013): The Future of Employment, probability of computerization, Oxford Martin School"),
    url: "https://www.oxfordmartin.ox.ac.uk/publications/the-future-of-employment-how-susceptible-are-jobs-to-computerisation",
  },
  ilo: {
    label:
      tx("ILO Working Paper 96 (Gmyrek et al. 2023): Generative AI and Jobs – Aufgaben-Exposition", "ILO Working Paper 96 (Gmyrek et al. 2023): Generative AI and Jobs, exposure of tasks"),
    url: "https://www.ilo.org/sites/default/files/2024-07/WP96_web.pdf",
  },
  wef: {
    label:
      tx("World Economic Forum: Future of Jobs Report 2025 – Arbeitgeber-Erwartungen bis 2030", "World Economic Forum: Future of Jobs Report 2025, what employers expect until 2030"),
    url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
  },
  iabBetriebe: {
    label:
      tx("IAB (2025): Jeder vierte Betrieb in Deutschland nutzt generative KI – IAB-Betriebspanel", "IAB (2025): One in four companies in Germany uses generative AI, IAB Establishment Panel (in German)"),
    url: "https://iab.de/presseinfo/jeder-vierte-betrieb-in-deutschland-nutzt-generative-ki/",
  },
  eloundou: {
    label:
      tx("Eloundou, Manning, Mishkin & Rock (2023/24): GPTs are GPTs – Aufgaben-Exposition akademischer Berufsgruppen, Science 384", "Eloundou, Manning, Mishkin & Rock (2023/24): GPTs are GPTs, exposure of tasks in academic occupations, Science 384"),
    url: "https://arxiv.org/abs/2303.10130",
  },
  clioLegal: {
    label:
      tx("Clio Legal Trends Report 2024/2025: Anteil automatisierbarer Aufgaben bei Anwält:innen, Paralegals und Kanzleifachangestellten", "Clio Legal Trends Report 2024/2025: share of tasks that can be automated for lawyers, paralegals and legal assistants"),
    url: "https://www.clio.com/resources/legal-trends/",
  },
};
