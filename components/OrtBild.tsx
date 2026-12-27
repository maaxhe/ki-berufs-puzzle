import { useMemo } from "react";
import type { Ort } from "@/data/orte";
import { zeichne } from "./papier/feder";
import { HOF, hof, hofVorn } from "./papier/hof";
import { KUECHE, kinder, kueche, kuecheVorn, spuele, theke } from "./papier/kueche";
import Papier from "./papier/Papier";

export type Wer = "mensch" | "zusammen" | "maschine";
type Station = { ebene: number } & Record<Wer, () => void>;

/** Zwei Ebenen Figuren, dazwischen und davor liegen Theke, Traktor und Beet. Die Kulisse wird je Ort nur einmal gezeichnet. */
const ORTE: Record<Ort["id"], { stationen: Record<string, Station>; schichten: () => string[] }> = {
  kueche: { stationen: KUECHE, schichten: () => [zeichne(kueche, 7), zeichne(kuecheVorn, 3), zeichne(theke, 5) + zeichne(spuele, 9) + zeichne(kinder, 4)] },
  hof: { stationen: HOF, schichten: () => [zeichne(hof, 7), zeichne(hofVorn, 3), ""] },
};
const roh = (svg: string) => ({ __html: svg });

export default function OrtBild({ ort, wahl }: { ort: Ort; wahl: Record<string, Wer> }) {
  const { stationen } = ORTE[ort.id];
  const [hinten, mitte, vorn] = useMemo(() => ORTE[ort.id].schichten(), [ort.id]);
  const figuren = (ebene: number) =>
    ort.stationen.map((s, i) => {
      const wer = wahl[s.id];
      const station = stationen[s.id];
      if (!wer || station.ebene !== ebene) return null;
      return <g key={ort.id + s.id + wer} className="ort-figur" dangerouslySetInnerHTML={roh(zeichne(station[wer], 40 + i))} />;
    });
  return (
    <Papier breite={720} hoehe={400} className="ort-svg">
      <g dangerouslySetInnerHTML={roh(hinten)} />
      {figuren(0)}
      <g dangerouslySetInnerHTML={roh(mitte)} />
      {figuren(1)}
      <g dangerouslySetInnerHTML={roh(vorn)} />
    </Papier>
  );
}
