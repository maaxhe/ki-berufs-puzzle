import Link from "next/link";
import { tx } from "@/lib/sprache";

export default function Disclaimer() {
  return (
    <p className="border-l-2 border-akzent pl-4 font-prose text-[0.95rem] leading-relaxed text-ink-2">
      {tx("Die Werte sind ein didaktisches Modell zur Diskussion, keine Prognose. Der Richtwert je Beruf orientiert sich an realer Forschung, nämlich an Frey & Osborne (2013) und dem IAB Job-Futuromat. Beide messen Unterschiedliches, deshalb verrechnen wir sie hier nicht. Die Einzelwerte pro Aufgabe sind eine begründete Schätzung, keine Messung. Mehr dazu auf der", "The values are a teaching model for discussion, not a forecast. The guide value for each job is based on real research, namely Frey & Osborne (2013) and the IAB Job-Futuromat. The two measure different things, so we don't combine them here. The individual values per task are a reasoned estimate, not a measurement. More on the")}{" "}
      <Link
        href="/methodik"
        className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {tx("Methodik-Seite", "methods page")}
      </Link>
      .
    </p>
  );
}
