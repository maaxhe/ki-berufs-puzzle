"use client";

import { useRef } from "react";
import Link from "next/link";
import { type Stufe, useStufe } from "@/lib/stufe";
import { StufenWahl } from "./Stufe";
import { useStrecke } from "./useStrecke";
import "./Fahrplan.css";
import { tx } from "@/lib/sprache";

type Eintrag = { titel: string; href: string; satz: string };

const KURZ: Record<Stufe, string> = { unter: "5-6", mittel: "7-10", ober: "ober" };
/** Was die Stufe oben auf der Startseite ausprobiert, siehe Stufe.tsx. */
const PROBIEREN: Record<Stufe, Eintrag> = {
  unter: { titel: tx("Wer macht was?", "Who does what?"), href: "#probieren", satz: tx("Verteilt die Arbeit in einer Schulküche und auf einem Bauernhof: Mensch, Maschine oder beide zusammen.", "Share out the work in a school kitchen and on a farm: a person, a machine or both together.") },
  mittel: { titel: tx("Was machst du gern?", "What do you like doing?"), href: "#probieren", satz: tx("Tipp an, was dir Spaß macht. Du bekommst drei Berufe und siehst, wofür sie dich brauchen.", "Tap what you enjoy. You get three jobs and see what they need you for.") },
  ober: { titel: tx("Mach deine eigene Schlagzeile", "Make your own headline"), href: "#probieren", satz: tx("Wie viele Berufe bedroht KI? Das hängt an der Regel, und die legst du fest.", "How many jobs does AI threaten? That depends on the rule, and you set it.") },
};
const SORTIEREN: Eintrag = { titel: tx("Einen Beruf sortieren", "Sort a job"), href: "#berufe", satz: tx("Such dir einen von 35 Berufen aus und entscheide bei jeder Aufgabe: Mensch oder KI?", "Pick one of 35 jobs and decide for every task: a person or AI?") };

function halte(eintraege: Eintrag[], lehrkraft?: true) {
  return eintraege.map((e) => (
    <li key={(lehrkraft ? "klasse " : "allein ") + e.href} data-lehrkraft={lehrkraft && ""}>
      <Link className="halt" href={e.href} {...(e.href.startsWith("https:") ? { target: "_blank", rel: "noopener" } : {})}>
        <span className="halt-titel">{e.titel}</span>
        <span className="halt-text">{e.satz}</span>
      </Link>
    </li>
  ));
}

/** Aufbau wie in allen Werkzeugen von coxilab: erst die Klasse, darunter „Mit der ganzen Klasse“ und „Allein oder zu zweit“ als Kopfbahnhöfe einer Linie. */
export default function Auswahl() {
  const stufe = useStufe();
  const ref = useRef<HTMLUListElement>(null);
  useStrecke(ref, stufe);
  const umfrage = `https://handzeichen.com/d/puzzle-${KURZ[stufe]}`;
  const zusammen: Eintrag =
    stufe === "unter"
      ? { ...PROBIEREN.unter, satz: tx("Zusammen am Beamer: Die Klasse entscheidet per Hand, eine Person tippt. Ihr verteilt die Arbeit in einer Schulküche und auf einem Bauernhof.", "Together on the projector: the class votes by show of hands, one person taps. You share out the work in a school kitchen and on a farm.") }
      : { titel: tx("Zusammen sortieren", "Sort together"), href: "/klasse", satz: tx("Raum öffnen, alle sortieren am Handy. Ihr seht, wo ihr euch einig seid und wo nicht. Etwa 45 Minuten.", "Open a room, everyone sorts on their phone. You see where you agree and where you don't. About 45 minutes.") };
  return (
    <div className="auswahl">
      <div className="klassenwahl">
        <p>{tx("Für welche Klasse?", "Which age group?")}</p>
        <StufenWahl />
      </div>
      <ul ref={ref} data-strecke className="fahrplan">
        <li className="kat" data-lehrkraft="">
          <h2 className="kat-titel">{tx("Mit der ganzen Klasse", "With the whole class")}</h2>
        </li>
        {halte(
          [
            { titel: tx("Umfrage zum Einstieg", "Opening poll"), href: `${umfrage}-start`, satz: tx("Ein paar kurze Fragen, alle stimmen am Handy ab. Ohne Namen und ohne Konto.", "A few quick questions, everyone votes on their phone. No names and no account. In German.") },
            zusammen,
            { titel: tx("Umfrage zum Schluss", "Closing poll"), href: `${umfrage}-schluss`, satz: tx("Stimmt am Ende noch einmal ab und schaut, was sich bewegt hat.", "Vote again at the end and see what has shifted. In German.") },
          ],
          true,
        )}
        <li className="kat">
          <h2 className="kat-titel">{tx("Allein oder zu zweit", "On your own or in pairs")}</h2>
        </li>
        {halte(stufe === "unter" ? [PROBIEREN.unter] : [PROBIEREN[stufe], SORTIEREN])}
      </ul>
    </div>
  );
}
