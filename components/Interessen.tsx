"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { berufe } from "@/data/berufe";
import { BERUF_INTERESSEN, INTERESSEN, type Interesse } from "@/data/interessen";

/** Klasse 7 bis 10: antippen, was man gern macht, und drei passende Berufe mit je einer KI- und einer Menschenaufgabe sehen. */
export default function Interessen() {
  const [wahl, setWahl] = useState<Interesse[]>([]);
  const [runde, setRunde] = useState(0);

  const passend = useMemo(() => {
    if (!wahl.length) return [];
    return berufe
      .map((b, i) => ({ b, i, n: (BERUF_INTERESSEN[b.slug] ?? []).filter((x) => wahl.includes(x)).length, m: (BERUF_INTERESSEN[b.slug] ?? []).length }))
      .filter((x) => x.n > 0)
      .sort((x, y) => y.n - x.n || x.m - y.m || x.i - y.i)
      .map((x) => x.b);
  }, [wahl]);
  const seiten = Math.ceil(passend.length / 3);
  const drei = passend.slice((runde % Math.max(1, seiten)) * 3).slice(0, 3);

  return (
    <div>
      <h2 className="stufen-titel">Was machst du gern?</h2>
      <p className="prose-text mt-3 text-ink">
        Tipp an, was zu dir passt. Du bekommst drei Berufe und siehst bei jedem, was dort schon eine KI kann und wofür sie dich brauchen.
      </p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Was machst du gern?">
        {INTERESSEN.map((x) => (
          <button
            key={x.id}
            type="button"
            className="chip"
            aria-pressed={wahl.includes(x.id)}
            onClick={() => {
              setRunde(0);
              setWahl((w) => (w.includes(x.id) ? w.filter((y) => y !== x.id) : [...w, x.id]));
            }}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {drei.length > 0 && (
          <ul className="vorschlaege">
            {drei.map((b) => {
              const sortiert = [...b.tasks].sort((x, y) => y.kiEignung - x.kiEignung);
              return (
                <li key={b.slug} className="slip-in">
                  <h3>
                    <Link href={`/puzzle/${b.slug}`}>{b.title}</Link>
                  </h3>
                  <dl>
                    <div className="bg-ki-wash">
                      <dt className="text-ki">Nimmt dir eine KI am ehesten ab</dt>
                      <dd>{sortiert[0].title}</dd>
                    </div>
                    <div className="bg-mensch-wash">
                      <dt className="text-mensch">Dafür brauchen sie dich</dt>
                      <dd>{sortiert[sortiert.length - 1].title}</dd>
                    </div>
                  </dl>
                  <span className="weiter" aria-hidden="true">
                    Selbst sortieren
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {wahl.length === 0 ? (
        <p className="hinweis">Das ist kein Berufstest. Es hilft dir nur beim Stöbern, und niemand sieht, was du antippst.</p>
      ) : (
        seiten > 1 && (
          <button type="button" className="knopf hell" onClick={() => setRunde((r) => r + 1)}>
            Andere Berufe zeigen
          </button>
        )
      )}
    </div>
  );
}
