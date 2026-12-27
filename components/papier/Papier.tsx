import type { ReactNode } from "react";
import korn from "./papierkorn.webp";

/** Ein Bild aus geschnittenem Papier. Das Papierkorn liegt einmal über dem ganzen Bild. */
export default function Papier({ breite, hoehe, className, children }: { breite: number; hoehe: number; className: string; children: ReactNode }) {
  const kacheln = [];
  for (let x = 0; x < breite; x += 320) for (let y = 0; y < hoehe; y += 320) kacheln.push(<image key={`${x} ${y}`} href={korn.src} x={x} y={y} width={320} height={320} />);
  return (
    <svg viewBox={`0 0 ${breite} ${hoehe}`} className={className} aria-hidden="true" focusable="false">
      {children}
      <g pointerEvents="none">{kacheln}</g>
    </svg>
  );
}
