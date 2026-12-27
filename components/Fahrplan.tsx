"use client";

import { useRef } from "react";
import { useStrecke } from "./useStrecke";
import "./Fahrplan.css";
import { tx } from "@/lib/sprache";

/**
 * "So läuft es ab": die Überschrift als Sackgassen-Bahnhof, darunter vier Haltestellen. Ohne JavaScript bleibt es eine normale Liste.
 * Mit JavaScript pendelt eine kleine Bahn und hält überall
 * (nicht bei "Bewegung reduzieren"). Maße kommen aus Fahrplan.css: --sx = Mitte der Linie, --sy = Höhe des Rings.
 */
export default function Fahrplan() {
  const ref = useRef<HTMLUListElement>(null);

  useStrecke(ref);

  return (
    <ul ref={ref} data-strecke className="fahrplan">
      <li className="kat">
        <h2 id="ablauf" className="kat-titel">{tx("So läuft es ab", "How it works")}</h2>
      </li>
      <li>
        <a className="halt" href="#berufe">
          <span className="halt-titel">{tx("1. Beruf wählen", "1. Choose a job")}</span>
          <span className="halt-text">{tx("Such dir unten einen Beruf aus der Liste aus.", "Pick a job from the list below.")}</span>
        </a>
      </li>
      <li>
        <div className="halt">
          <span className="halt-titel">{tx("2. Aufgaben sortieren", "2. Sort the tasks")}</span>
          <span className="halt-text">{tx("Du ordnest die Aufgaben in zwei Spalten: was KI heute übernehmen kann und was beim Menschen bleibt.", "You sort the tasks into two columns: what AI can take over today and what stays with people.")}</span>
        </div>
      </li>
      <li>
        <div className="halt">
          <span className="halt-titel">{tx("3. Mit der Forschung vergleichen", "3. Compare with the research")}</span>
          <span className="halt-text">{tx("Danach siehst du, wie Arbeitsmarktforschung dieselben Aufgaben einschätzt.", "Then you see how labor market research rates the same tasks.")}</span>
        </div>
      </li>
      <li data-lehrkraft="">
        <a className="halt" href="https://coxilab.de/handzeichen/" target="_blank" rel="noopener">
          <span className="halt-titel">{tx("4. Mit Handzeichen nachbesprechen ↗", "4. Follow up with Handzeichen ↗")}</span>
          <span className="halt-text">{tx("Zu jedem Beruf gibt es eine Umfrage: Ob KI es auch soll, ist Meinungssache.", "There is a poll for every job (in German): whether AI should do it is a matter of opinion.")}</span>
        </a>
      </li>
    </ul>
  );
}
