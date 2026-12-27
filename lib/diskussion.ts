import type { PuzzleEinheit } from "@/types";
import { istGrenzfall } from "./scoring";
import { tx } from "@/lib/sprache";

/**
 * Diskussionsfragen für Lehrkräfte – automatisch aus den Daten der jeweiligen
 * Einheit abgeleitet (Grenzfälle, Überraschungen, Extreme), damit sie zum
 * konkreten Beruf oder Studiengang passen statt generisch zu bleiben.
 */
export function diskussionsfragen(einheit: PuzzleEinheit): string[] {
  const fragen: string[] = [];
  const sortiertNachKi = [...einheit.tasks].sort(
    (a, b) => b.kiEignung - a.kiEignung,
  );
  const mostKi = sortiertNachKi[0];
  const mostMensch = sortiertNachKi[sortiertNachKi.length - 1];
  const grenzfall = [...einheit.tasks]
    .filter((t) => istGrenzfall(t.kiEignung))
    .sort((a, b) => Math.abs(a.kiEignung - 50) - Math.abs(b.kiEignung - 50))[0];
  const ueberraschend = einheit.tasks.filter((t) => t.ueberraschend);

  if (grenzfall) {
    fragen.push(
      tx(`Bei „${grenzfall.title}“ ist beides gut vertretbar. Wie würdet ihr entscheiden, und woran macht ihr das fest?`, `For “${grenzfall.title}”, both answers make sense. How would you decide, and what is your reason?`),
    );
  }
  if (ueberraschend[0]) {
    fragen.push(
      tx(`„${ueberraschend[0].title}“ ist eine Aufgabe, bei der die Faustregel „Verwaltung = KI, Beziehung = Mensch“ in die Irre führt. Warum?`, `“${ueberraschend[0].title}” is a task where the rule of thumb “administration = AI, relationships = human” leads you astray. Why?`),
    );
  }
  if (mostKi) {
    fragen.push(
      tx(`Wenn KI „${mostKi.title}“ übernimmt: Was könnte die Person mit der gewonnenen Zeit anfangen? Und wer profitiert davon?`, `If AI takes over “${mostKi.title}”: what could the person do with the time they gain? And who benefits from it?`),
    );
  }
  if (mostMensch) {
    fragen.push(
      tx(`„${mostMensch.title}“ bleibt beim Menschen. Wäre das auch so, wenn es billiger wäre, es der KI zu überlassen? Und wenn niemand dafür haften müsste?`, `“${mostMensch.title}” stays with people. Would that still be true if it were cheaper to leave it to AI? And if nobody had to be liable for it?`),
    );
  }
  if (einheit.tippsMenschlich[0]) {
    fragen.push(
      tx(`Als Stärke bleibt: „${einheit.tippsMenschlich[0]}“. Wie könnte man das in der Ausbildung oder im Studium gezielt üben?`, `A strength that remains: “${einheit.tippsMenschlich[0]}”. How could you practice it on purpose during training or a degree?`),
    );
  }
  if (einheit.tasks.some((t) => t.kontext)) {
    fragen.push(
      tx("Welche Aufgaben fallen schon im Studium an, welche erst im Beruf danach? Verändert KI beides gleich stark?", "Which tasks already come up during your studies, which only in the job afterward? Does AI change both equally?"),
    );
  }
  fragen.push(
    tx("Nennt eine Aufgabe, die KI heute könnte, die ihr aber trotzdem nicht automatisieren würdet. Warum nicht?", "Name a task that AI could do today but that you still wouldn't automate. Why not?"),
  );
  return fragen;
}
