import { useId, type ReactNode } from "react";
import korn from "./papierkorn.webp";

/** Ein Bild aus geschnittenem Papier. Das Papierkorn liegt einmal über dem ganzen Bild, wie auf echtem Papier ungleich dicht. */
export default function Papier({ breite, hoehe, className, children }: { breite: number; hoehe: number; className: string; children: ReactNode }) {
  const id = useId();
  const kacheln = [];
  for (let x = 0; x < breite; x += 320) for (let y = 0; y < hoehe; y += 320) kacheln.push(<image key={`${x} ${y}`} href={korn.src} x={x} y={y} width={320} height={320} />);
  return (
    <svg viewBox={`0 0 ${breite} ${hoehe}`} className={className} aria-hidden="true" focusable="false">
      {children}
      <linearGradient id={`${id}f`} x2="1" y2=".6">
        {[0.9, 0.5, 1, 0.65].map((dichte, i) => (
          <stop key={i} offset={i / 3} stopColor="#fff" stopOpacity={dichte} />
        ))}
      </linearGradient>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={breite} height={hoehe}>
        <rect width={breite} height={hoehe} fill={`url(#${id}f)`} />
      </mask>
      <g pointerEvents="none" mask={`url(#${id})`}>
        {kacheln}
      </g>
    </svg>
  );
}
