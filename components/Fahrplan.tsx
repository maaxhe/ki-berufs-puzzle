"use client";

import { useRef } from "react";
import { useStrecke } from "./useStrecke";
import "./Fahrplan.css";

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
        <h2 id="ablauf" className="kat-titel">So läuft es ab</h2>
      </li>
      <li>
        <a className="halt" href="#berufe">
          <span className="halt-titel">1. Beruf wählen</span>
          <span className="halt-text">Such dir unten einen Beruf aus der Liste aus.</span>
        </a>
      </li>
      <li>
        <div className="halt">
          <span className="halt-titel">2. Aufgaben sortieren</span>
          <span className="halt-text">Du ordnest die Aufgaben in zwei Spalten: was KI heute übernehmen kann und was beim Menschen bleibt.</span>
        </div>
      </li>
      <li>
        <div className="halt">
          <span className="halt-titel">3. Mit der Forschung vergleichen</span>
          <span className="halt-text">Danach siehst du, wie Arbeitsmarktforschung dieselben Aufgaben einschätzt.</span>
        </div>
      </li>
      <li data-lehrkraft="">
        <a className="halt" href="https://coxilab.de/handzeichen/" target="_blank" rel="noopener">
          <span className="halt-titel">4. Mit Handzeichen nachbesprechen ↗</span>
          <span className="halt-text">Zu jedem Beruf gibt es eine Umfrage: Ob KI es auch soll, ist Meinungssache.</span>
        </a>
      </li>
    </ul>
  );
}
