/** Zwei Orte für Klasse 5 und 6. Es gibt kein Richtig und Falsch: `dazu` erzählt nur, was Maschinen dort heute können. */
export interface Station {
  id: string;
  titel: string;
  frage: string;
  dazu: string;
  /** Punkt zum Antippen und Platz der Figur, im Bild 720 × 400 */
  punkt: [number, number];
  figur: [number, number];
}
export interface Ort {
  id: "kueche" | "hof";
  name: string;
  einstieg: string;
  gespraech: string;
  stationen: Station[];
}

export const orte: Ort[] = [
  {
    id: "kueche",
    name: "Schulküche",
    einstieg: "Um zwölf kommen 200 hungrige Kinder. Tippt auf eine Zahl und entscheidet: Wer macht das?",
    gespraech: "In welcher Küche würdet ihr lieber essen: in einer mit vielen Menschen oder in einer mit vielen Maschinen? Und in welcher lieber arbeiten?",
    stationen: [
      { id: "schneiden", titel: "Möhren schneiden", frage: "200 Kinder, 400 Möhren. Wer schneidet?", dazu: "In großen Küchen schneiden Maschinen schon lange. Bei einem krummen Kürbis greift meistens trotzdem ein Mensch zum Messer.", punkt: [92, 255], figur: [92, 190] },
      { id: "schmecken", titel: "Suppe abschmecken", frage: "Fehlt da noch Salz?", dazu: "Ein Messgerät findet heraus, wie viel Salz in der Suppe ist. Ob sie lecker ist, muss jemand probieren.", punkt: [238, 256], figur: [236, 190] },
      { id: "zaehlen", titel: "Vorräte zählen und bestellen", frage: "Reichen die Nudeln bis Freitag?", dazu: "Zählen und Bestellen kann ein Computer richtig gut. Dass am Freitag drei Klassen auf Wandertag sind, muss ihm aber jemand sagen.", punkt: [620, 74], figur: [540, 190] },
      { id: "allergie", titel: "Auf Allergien achten", frage: "Mila darf keine Nüsse essen. Wer passt auf?", dazu: "Ein Computer vergisst keine Liste. Wenn in der Liste aber etwas Falsches steht, merkt er das nicht. Deshalb schauen am besten zwei hin.", punkt: [400, 72], figur: [388, 190] },
      { id: "ausgeben", titel: "Essen ausgeben", frage: "Alle stehen an. Wer füllt die Teller?", dazu: "Es gibt Automaten, die Essen ausgeben. Sie sehen aber nicht, dass du heute einen schlechten Tag hast und eine extra Kelle Pudding brauchst.", punkt: [250, 340], figur: [160, 318] },
      { id: "spuelen", titel: "Abwaschen", frage: "200 Teller sind schmutzig. Wer spült?", dazu: "Die Spülmaschine ist auch eine Maschine, nur ganz ohne KI. Einräumen muss sie fast immer noch ein Mensch.", punkt: [560, 340], figur: [478, 318] },
    ],
  },
  {
    id: "hof",
    name: "Bauernhof",
    einstieg: "60 Kühe, ein Rübenfeld und nie genug Zeit. Tippt auf eine Zahl und entscheidet: Wer macht das?",
    gespraech: "Eine Maschine wird nie müde und braucht kein Wochenende. Was fehlt den Tieren trotzdem, wenn auf dem Hof nur noch Maschinen arbeiten?",
    stationen: [
      { id: "melken", titel: "Kühe melken", frage: "Jeden Tag, auch an Weihnachten. Wer melkt?", dazu: "Auf manchen Höfen steht schon ein Melkroboter. Die Kuh geht selbst hin, wenn sie gemolken werden will.", punkt: [70, 236], figur: [36, 262] },
      { id: "krank", titel: "Merken, dass eine Kuh krank ist", frage: "Liese frisst heute kaum. Wer merkt es?", dazu: "Ein Halsband mit Messgerät merkt, wenn eine Kuh weniger frisst als sonst. Was ihr fehlt, findet dann die Tierärztin heraus.", punkt: [318, 184], figur: [262, 226] },
      { id: "traktor", titel: "Traktor fahren", frage: "Schnurgerade über den Acker. Wer lenkt?", dazu: "Viele Traktoren halten ihre Spur mit Hilfe von Satelliten. Meistens sitzt noch ein Mensch drin und passt auf.", punkt: [600, 152], figur: [512, 214] },
      { id: "ernte", titel: "Entscheiden, wann geerntet wird", frage: "Morgen soll es regnen. Heute ernten oder warten?", dazu: "Das Wetter rechnet ein Computer aus. Entscheiden muss jemand, der auch damit leben kann, wenn es schiefgeht.", punkt: [452, 92], figur: [420, 178] },
      { id: "unkraut", titel: "Unkraut erkennen", frage: "Rübe oder Unkraut? Wer jätet?", dazu: "Eine Kamera kann Rüben und Unkraut unterscheiden. Sie hat das an sehr vielen Fotos geübt, und manchmal irrt sie sich trotzdem.", punkt: [604, 330], figur: [456, 330] },
      { id: "kalb", titel: "Beim Kalben helfen", frage: "Drei Uhr nachts, ein Kalb kommt. Wer ist da?", dazu: "Eine Kamera im Stall kann Bescheid sagen, wenn es losgeht. Anpacken und beruhigen muss jemand, der wirklich da ist.", punkt: [232, 340], figur: [92, 352] },
    ],
  },
];
