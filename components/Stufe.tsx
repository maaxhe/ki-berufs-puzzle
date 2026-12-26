"use client";

import { STUFEN, setStufe, useStufe } from "@/lib/stufe";
import Interessen from "./Interessen";
import KleinerOrt from "./KleinerOrt";
import Rechenregel from "./Rechenregel";
import "./Stufe.css";

export function StufenWahl() {
  const stufe = useStufe();
  return (
    <div className="stufen" role="group" aria-label="Für welche Klasse?">
      {STUFEN.map((s) => (
        <button key={s.id} type="button" aria-pressed={s.id === stufe} onClick={() => setStufe(s.id)}>
          {s.label}
        </button>
      ))}
    </div>
  );
}

export default function Stufe() {
  const stufe = useStufe();
  return (
    <section className="stufen-feld" aria-live="off">
      {stufe === "unter" ? <KleinerOrt /> : stufe === "ober" ? <Rechenregel /> : <Interessen />}
    </section>
  );
}
