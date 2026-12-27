import { tx } from "@/lib/sprache";

/** Zwei Orte für Klasse 5 und 6. Es gibt kein Richtig und Falsch: `dazu` erzählt nur, was Maschinen dort heute können. */
export interface Station {
  id: string;
  titel: string;
  frage: string;
  dazu: string;
  /** Punkt zum Antippen, im Bild 720 × 400. Was dort erscheint, steht unter derselben id in components/papier/. */
  punkt: [number, number];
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
    name: tx("Schulküche", "School kitchen"),
    einstieg: tx("Um zwölf kommen 200 hungrige Kinder. Tippt auf eine Zahl und entscheidet: Wer macht das?", "At twelve, 200 hungry children are coming. Tap a number and decide: who does this?"),
    gespraech: tx("In welcher Küche würdet ihr lieber essen: in einer mit vielen Menschen oder in einer mit vielen Maschinen? Und in welcher lieber arbeiten?", "Which kitchen would you rather eat in: one with lots of people or one with lots of machines? And which one would you rather work in?"),
    stationen: [
      { id: "schneiden", titel: tx("Möhren schneiden", "Chopping carrots"), frage: tx("200 Kinder, 400 Möhren. Wer schneidet?", "200 children, 400 carrots. Who does the chopping?"), dazu: tx("In großen Küchen schneiden Maschinen schon lange. Bei einem krummen Kürbis greift meistens trotzdem ein Mensch zum Messer.", "In big kitchens, machines have been chopping for a long time. But when a pumpkin is all crooked, it's usually a person who picks up the knife."), punkt: [58, 238] },
      { id: "schmecken", titel: tx("Suppe abschmecken", "Tasting the soup"), frage: tx("Fehlt da noch Salz?", "Does it need more salt?"), dazu: tx("Ein Messgerät findet heraus, wie viel Salz in der Suppe ist. Ob sie lecker ist, muss jemand probieren.", "A meter can find out how much salt is in the soup. Whether it tastes good, somebody has to try."), punkt: [293, 186] },
      { id: "zaehlen", titel: tx("Vorräte zählen und bestellen", "Counting and ordering supplies"), frage: tx("Reichen die Nudeln bis Freitag?", "Will the pasta last until Friday?"), dazu: tx("Zählen und Bestellen kann ein Computer richtig gut. Dass am Freitag drei Klassen auf Wandertag sind, muss ihm aber jemand sagen.", "A computer is really good at counting and ordering. But somebody has to tell it that three classes are away on a trip on Friday."), punkt: [574, 90] },
      { id: "allergie", titel: tx("Auf Allergien achten", "Watching out for allergies"), frage: tx("Mila darf keine Nüsse essen. Wer passt auf?", "Mila can't eat nuts. Who watches out for that?"), dazu: tx("Ein Computer vergisst keine Liste. Wenn in der Liste aber etwas Falsches steht, merkt er das nicht. Deshalb schauen am besten zwei hin.", "A computer never forgets a list. But if something in the list is wrong, it doesn't notice. So it's best when two of them check."), punkt: [404, 238] },
      { id: "ausgeben", titel: tx("Essen ausgeben", "Serving the food"), frage: tx("Alle stehen an. Wer füllt die Teller?", "Everyone is lining up. Who fills the plates?"), dazu: tx("Es gibt Automaten, die Essen ausgeben. Sie sehen aber nicht, dass du heute einen schlechten Tag hast und eine extra Kelle Pudding brauchst.", "There are machines that serve food. But they don't see that you're having a bad day and need an extra scoop of pudding."), punkt: [200, 366] },
      { id: "spuelen", titel: tx("Abwaschen", "Washing the dishes"), frage: tx("200 Teller sind schmutzig. Wer spült?", "200 plates are dirty. Who washes them?"), dazu: tx("Die Spülmaschine ist auch eine Maschine, nur ganz ohne KI. Einräumen muss sie fast immer noch ein Mensch.", "The dishwasher is a machine too, just without any AI. It's almost always still a person who has to load it."), punkt: [630, 366] },
    ],
  },
  {
    id: "hof",
    name: tx("Bauernhof", "Farm"),
    einstieg: tx("60 Kühe, ein Rübenfeld und nie genug Zeit. Tippt auf eine Zahl und entscheidet: Wer macht das?", "60 cows, a beet field and never enough time. Tap a number and decide: who does this?"),
    gespraech: tx("Eine Maschine wird nie müde und braucht kein Wochenende. Was fehlt den Tieren trotzdem, wenn auf dem Hof nur noch Maschinen arbeiten?", "A machine never gets tired and needs no weekend. What would the animals still miss if only machines worked on the farm?"),
    stationen: [
      { id: "melken", titel: tx("Kühe melken", "Milking the cows"), frage: tx("Jeden Tag, auch an Weihnachten. Wer melkt?", "Every day, even at Christmas. Who does the milking?"), dazu: tx("Auf manchen Höfen steht schon ein Melkroboter. Die Kuh geht selbst hin, wenn sie gemolken werden will.", "Some farms already have a milking robot. The cow walks up to it by herself when she wants to be milked."), punkt: [152, 116] },
      { id: "krank", titel: tx("Merken, dass eine Kuh krank ist", "Noticing that a cow is sick"), frage: tx("Liese frisst heute kaum. Wer merkt es?", "Liese is hardly eating today. Who notices?"), dazu: tx("Ein Halsband mit Messgerät merkt, wenn eine Kuh weniger frisst als sonst. Was ihr fehlt, findet dann die Tierärztin heraus.", "A collar with a sensor notices when a cow eats less than usual. Then the vet finds out what's wrong with her."), punkt: [292, 268] },
      { id: "traktor", titel: tx("Traktor fahren", "Driving the tractor"), frage: tx("Schnurgerade über den Acker. Wer lenkt?", "Dead straight across the field. Who steers?"), dazu: tx("Viele Traktoren halten ihre Spur mit Hilfe von Satelliten. Meistens sitzt noch ein Mensch drin und passt auf.", "Many tractors keep to their track with the help of satellites. Usually there's still a person inside who keeps watch."), punkt: [646, 260] },
      { id: "ernte", titel: tx("Entscheiden, wann geerntet wird", "Deciding when to harvest"), frage: tx("Morgen soll es regnen. Heute ernten oder warten?", "Rain is forecast for tomorrow. Harvest today or wait?"), dazu: tx("Das Wetter rechnet ein Computer aus. Entscheiden muss jemand, der auch damit leben kann, wenn es schiefgeht.", "A computer works out the weather. The decision is up to somebody who can live with it if it goes wrong."), punkt: [440, 106] },
      { id: "unkraut", titel: tx("Unkraut erkennen", "Spotting weeds"), frage: tx("Rübe oder Unkraut? Wer jätet?", "Beet or weed? Who does the weeding?"), dazu: tx("Eine Kamera kann Rüben und Unkraut unterscheiden. Sie hat das an sehr vielen Fotos geübt, und manchmal irrt sie sich trotzdem.", "A camera can tell beets from weeds. It has practiced on a huge number of photos, and sometimes it still gets it wrong."), punkt: [580, 350] },
      { id: "kalb", titel: tx("Beim Kalben helfen", "Helping a calf be born"), frage: tx("Drei Uhr nachts, ein Kalb kommt. Wer ist da?", "Three in the morning, a calf is coming. Who is there?"), dazu: tx("Eine Kamera im Stall kann Bescheid sagen, wenn es losgeht. Anpacken und beruhigen muss jemand, der wirklich da ist.", "A camera in the barn can let you know when it starts. Lending a hand and keeping the cow calm takes somebody who is really there."), punkt: [132, 364] },
    ],
  },
];
