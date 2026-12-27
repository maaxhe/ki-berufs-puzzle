"use client";

import { useRef } from "react";
import Link from "next/link";
import { type Stufe, useStufe } from "@/lib/stufe";
import { StufenWahl } from "./Stufe";
import { useStrecke } from "./useStrecke";
import "./Fahrplan.css";

type Eintrag = { titel: string; href: string; satz: string };

const KURZ: Record<Stufe, string> = { unter: "5-6", mittel: "7-10", ober: "ober" };
/** Was die Stufe oben auf der Startseite ausprobiert, siehe Stufe.tsx. */
const PROBIEREN: Record<Stufe, Eintrag> = {
  unter: { titel: "Wer macht was?", href: "#probieren", satz: "Verteilt die Arbeit in einer Schulküche und auf einem Bauernhof: Mensch, Maschine oder beide zusammen." },
  mittel: { titel: "Was machst du gern?", href: "#probieren", satz: "Tipp an, was dir Spaß macht. Du bekommst drei Berufe und siehst, wofür sie dich brauchen." },
  ober: { titel: "Mach deine eigene Schlagzeile", href: "#probieren", satz: "Wie viele Berufe bedroht KI? Das hängt an der Regel, und die legst du fest." },
};
const SORTIEREN: Eintrag = { titel: "Einen Beruf sortieren", href: "#berufe", satz: "Such dir einen von 35 Berufen aus und entscheide bei jeder Aufgabe: Mensch oder KI?" };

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
      ? { ...PROBIEREN.unter, satz: "Zusammen am Beamer: Die Klasse entscheidet per Hand, eine Person tippt. Ihr verteilt die Arbeit in einer Schulküche und auf einem Bauernhof." }
      : { titel: "Zusammen sortieren", href: "/klasse", satz: "Raum öffnen, alle sortieren am Handy. Ihr seht, wo ihr euch einig seid und wo nicht. Etwa 45 Minuten." };
  return (
    <div className="auswahl">
      <div className="klassenwahl">
        <p>Für welche Klasse?</p>
        <StufenWahl />
      </div>
      <ul ref={ref} data-strecke className="fahrplan">
        <li className="kat" data-lehrkraft="">
          <h2 className="kat-titel">Mit der ganzen Klasse</h2>
        </li>
        {halte(
          [
            { titel: "Umfrage zum Einstieg", href: `${umfrage}-start`, satz: "Ein paar kurze Fragen, alle stimmen am Handy ab. Ohne Namen und ohne Konto." },
            zusammen,
            { titel: "Umfrage zum Schluss", href: `${umfrage}-schluss`, satz: "Stimmt am Ende noch einmal ab und schaut, was sich bewegt hat." },
          ],
          true,
        )}
        <li className="kat">
          <h2 className="kat-titel">Allein oder zu zweit</h2>
        </li>
        {halte(stufe === "unter" ? [PROBIEREN.unter] : [PROBIEREN[stufe], SORTIEREN])}
      </ul>
    </div>
  );
}
