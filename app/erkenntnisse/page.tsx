import type { Metadata } from "next";
import Link from "next/link";
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("Was mir beim Bauen aufgefallen ist | KI-Berufs-Puzzle", "What I noticed while building this | AI Jobs Puzzle"),
  description:
    tx("Fast 500 Aufgaben aus Berufen und Studiengängen kalibriert. Was dabei an Mustern sichtbar wurde.", "Almost 500 tasks from jobs and degrees, each given a value. The patterns that became visible along the way."),
};

export default function ErkenntnissePage() {
  return (
    <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <Link
        href="/"
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {tx("Alle Berufe", "All jobs")}
      </Link>

      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-ink">
        {tx("Was mir beim Bauen aufgefallen ist", "What I noticed while building this")}
      </h1>

      <div className="prose-text mt-6 max-w-[46rem] space-y-8 text-ink">
        <section className="space-y-3">
          <p>
            {tx("Studium oder Ausbildung: Was ist eigentlich sicherer vor KI? Das war die Frage, die mich zu diesem Tool gebracht hat. Und meine Vermutung ging eher in die andere Richtung, als man erwarten würde: Handwerk trifft es am wenigsten. Da geht es um echte Hände, echte Werkstoffe, echte Räume. Das übernimmt kein Modell einfach so. Meine eigenen Daten bestätigen das allerdings nur teilweise: Pflege, Erziehung und Physiotherapie liegen im Schnitt niedriger als die meisten Handwerksberufe. Die eigentlich unbequeme Frage ist doch: Lohnt sich ein Studium überhaupt noch, wenn Sprachmodelle immer zuverlässiger akademische Texte schreiben, Code produzieren, Analysen liefern, also genau die Dinge, für die man früher jahrelang studiert hat?", "A degree or vocational training: which is actually safer from AI? That was the question that brought me to this tool. And my guess went in a different direction than you might expect: the trades are affected least. They are about real hands, real materials, real spaces. No model simply takes that over. My own data only partly confirms this, though: nursing, childcare and physiotherapy are lower on average than most trades. The really uncomfortable question is this one: is a degree still worth it at all when language models get more and more reliable at writing academic texts, producing code and delivering analyses, exactly the things people used to study for years to do?")}
          </p>
          <p>
            {tx("Also habe ich angefangen, Aufgabe für Aufgabe durchzugehen. Erst für 35 Berufe, dann für 24 Studiengänge, am Ende fast 500 einzelne Aufgaben. Und je mehr ich kalibriert habe, desto klarer wurde: Ein Studium ist nicht automatisch die sicherere Wahl. Der Bildungsweg selbst sagt fast nichts darüber aus, wie gut du vor KI geschützt bist.", "So I started going through task by task. First for 35 jobs, then for 24 degrees, almost 500 individual tasks in the end. And the more values I set, the clearer it became: a degree isn't automatically the safer choice. The educational path itself says almost nothing about how well you are protected from AI.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Der Titel entscheidet nicht. Die Aufgabe entscheidet.", "The title doesn't decide. The task does.")}
          </h2>
          <p>
            {tx("Jura und BWL. Zwei Studiengänge, die man eher selten mit Automatisierungsangst verbindet. Und trotzdem: voller Routine, die KI heute schon gut kann. Standardverträge, Kennzahlen berechnen, Rechtsrecherche. Bei Kanzleifachangestellten gelten laut", "Law and business administration. Two degrees people rarely connect with a fear of automation. And still: full of routine that AI can already do well today. Standard contracts, calculating key figures, legal research. For paralegals, according to")} <em>Clio Legal Trends</em> {tx("um die 81 % der Aufgaben als automatisierbar. Bei Anwält:innen selbst sind es nur rund 57 %. Allein das zeigt schon: Innerhalb eines einzigen Berufsfelds kann der Unterschied riesig sein, je nachdem, wer die Aufgabe eigentlich macht.", "around 81% of tasks can be automated. For lawyers themselves it's only around 57%. That alone shows it: within a single field, the difference can be huge, depending on who actually does the task.")}
          </p>
          <p>
            {tx("Auf der anderen Seite: Pflegefachkraft, Erzieher:in, Soziale Arbeit. Alles Berufe bzw. Studiengänge ohne großen akademischen Nimbus. Aber mit einem Kern, an den KI nicht rankommt. Da geht es um Vertrauen, um Präsenz, um Verantwortung für einen anderen Menschen. Das lässt sich nicht outsourcen, egal wie gut das nächste Sprachmodell wird.", "On the other side: nurse, childcare worker, social work. All of them jobs or degrees without a big academic halo. But with a core AI can't reach. They are about trust, about presence, about responsibility for another person. That can't be outsourced, no matter how good the next language model gets.")}
          </p>
          <p>
            {tx("Die ehrliche Lektion daraus: Es ist nicht der Bildungsweg, der zählt. Es ist, wie viel von dem, was du tatsächlich tust, Beziehungsarbeit oder persönliche Verantwortung ist und wie viel davon strukturierte, wiederholbare Routine.", "The honest lesson: what counts isn't the educational path. It's how much of what you actually do is relationship work or personal responsibility, and how much of it is structured, repeatable routine.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Können heißt nicht Machen", "Being able to doesn't mean doing it")}
          </h2>
          <p>
            {tx("Das war mir vorher schon klar, aber beim Kalibrieren von fast 500 Aufgaben ist es mir noch mal richtig bewusst geworden: Dass eine Aufgabe automatisierbar", "I knew this before, but setting values for almost 500 tasks made it really sink in: just because a task")} <em>{tx("ist", "can")}</em>{tx(", heißt nicht, dass sie automatisiert", " be automated doesn't mean it")} <em>{tx("wird", "will")}</em>{tx(". Dazwischen stehen Kosten, Recht, Haftung und schlicht der Wunsch, mit einem Menschen zu tun zu haben. Ein Sprachmodell kann heute einen Pflegebericht formulieren. Heißt das, die Fachkraft wird überflüssig? Nein.", " be. In between are costs, law, liability and simply the wish to deal with a person. A language model can write a nursing report today. Does that make the nurse redundant? No.")}
          </p>
          <p>
            {tx("Fast jeder Beruf und jeder Studiengang, den ich mir angeschaut habe, hat beides: stark automatisierbare Anteile und Anteile, die ziemlich menschlich bleiben. Die eigentliche Zukunftsfrage ist meistens nicht „gibt es meinen Job noch“, sondern „welcher Teil meiner Arbeit wächst gerade“.", "Almost every job and every degree I looked at has both: parts that can be automated to a large extent and parts that stay quite human. The real question for the future usually isn't “will my job still exist” but “which part of my work is growing right now”.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Was das für dich bedeutet", "What this means for you")}
          </h2>
          <p>
            {tx("Wenn du gerade zwischen Ausbildung und Studium stehst: Frag weniger „welcher Weg ist sicherer“ und mehr „was mache ich in diesem Beruf eigentlich den ganzen Tag“. Steckt viel Vertrauen, Präsenz oder Verantwortung für andere Menschen drin? Dann bist du vermutlich gut aufgestellt, unabhängig davon, ob davor ein Ausbildungs- oder ein Studienzeugnis stand.", "If you are deciding between vocational training and a degree right now: ask less “which path is safer” and more “what do I actually do all day in this job”. Is there a lot of trust, presence or responsibility for other people in it? Then you are probably in a good position, whether you got there through training or a degree.")}
          </p>
          <p>
            {tx("Sortier ein paar Aufgaben selbst durch, bei einem Beruf oder einem Studiengang, der dich interessiert, und schau, wo du mit dem Modell übereinstimmst und wo nicht. Genau diese Meinungsverschiedenheiten sind der spannendste Teil.", "Sort a few tasks yourself, in a job or a degree that interests you, and see where you agree with the model and where you don't. Those disagreements are the most interesting part.")}
          </p>
        </section>

        <section className="space-y-2 border-t-2 border-rule pt-6 text-sm">
          <p>
            {tx("Woher die einzelnen Zahlen und Quellen kommen, steht ausführlich auf der", "Where the individual numbers and sources come from is described in detail on the")}{" "}
            <Link
              href="/methodik"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              {tx("Methodik-Seite", "methods page")}
            </Link>
            {tx(". Und wie dieses Tool selbst mit KI gebaut wurde, inklusive der Stellen, an denen ich der KI widersprechen musste. Das steht auf der", ". And how this tool itself was built with AI, including the points where I had to disagree with the AI, is described on the")}{" "}
            <Link
              href="/entstehung"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              {tx("Entstehungs-Seite", "page about how it was made")}
            </Link>
            .
          </p>
        </section>

        <p className="pt-2 text-sm text-ink-2">{tx("Bis zum nächsten Mal, Euer Max", "Until next time, yours, Max")}</p>
      </div>
    </div>
  );
}
