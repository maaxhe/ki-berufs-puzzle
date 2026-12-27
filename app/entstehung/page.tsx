import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("Wie dieses Tool entstanden ist | KI-Berufs-Puzzle", "How this tool was made | AI Jobs Puzzle"),
  description:
    tx("Gebaut mit Claude Code in einigen Wochen. Und was das darüber zeigt, wie man heute mit KI arbeitet.", "Built with Claude Code in a few weeks. And what that shows about working with AI today."),
};

export default function EntstehungPage() {
  return (
    <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <Link
        href="/"
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {tx("Alle Berufe", "All jobs")}
      </Link>

      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-ink">
        {tx("Wie dieses Tool entstanden ist", "How this tool was made")}
      </h1>

      <div className="prose-text mt-6 max-w-[46rem] space-y-8 text-ink">
        <section className="space-y-3">
          <p>
            {tx("Kurze Frage vorweg: Wie lange, glaubst du, hat es gedauert, dieses Tool zu bauen: 35 Berufe, 24 Studiengänge, fast 500 einzelne Aufgaben, Drag&Drop, Vergleichsseiten, alles? Ein halbes Jahr? Ein Team von Entwickler:innen?", "A quick question first: how long do you think it took to build this tool: 35 jobs, 24 degrees, almost 500 individual tasks, drag and drop, comparison pages, everything? Half a year? A team of developers?")}
          </p>
          <p>
            {tx("Die erste Version: ein paar Tage. Allein. Mit einem Werkzeug namens", "The first version: a few days. Alone. With a tool called")}{" "}
            <strong>Claude Code</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Was ist Claude Code eigentlich?", "What is Claude Code, actually?")}
          </h2>
          <p>
            {tx("Claude Code ist ein KI-Modell von Anthropic, das nicht nur Text ausgibt wie ein Chatbot, sondern direkt in einem Projekt arbeitet: Es liest Code, schreibt ihn, testet ihn selbst, findet eigene Fehler und behebt sie. Und das in einer Endlosschleife, bis etwas Funktionierendes dabei rauskommt. Man nennt das", "Claude Code is an AI tool by Anthropic that doesn't only output text like a chatbot but works directly in a project: it reads code, writes it, tests it, finds its own mistakes and fixes them. And it does so in a loop until something works. This is called")}{" "}
            <em>{tx("agentisches Coden", "agentic coding")}</em>{tx(": Ich gebe eine Aufgabe, und das Modell arbeitet sie eigenständig ab, statt nur einen Codeschnipsel vorzuschlagen, den ich selbst einbauen müsste.", ": I give it a task, and the model works through it on its own instead of only suggesting a snippet of code I would have to build in myself.")}
          </p>
          <p>
            {tx("Konkret heißt das: Ich habe getippt „mach die Studiengänge-Seite optisch unterscheidbar von den Berufen“ oder „die Prozentzahlen wirken zu ungenau, überleg dir was Besseres“. Und Claude Code hat selbstständig Dateien durchsucht, CSS-Variablen umgebaut, Code geschrieben, den Build laufen lassen, Fehler gefunden und korrigiert, bis die Seite tatsächlich lief.", "In practice, I typed things like “make the degrees page look different from the jobs” or “the percentages seem too inexact, think of something better”. And Claude Code searched files on its own, rebuilt CSS variables, wrote code, ran the build, found errors and corrected them until the page actually worked.")}
          </p>
          <figure className="space-y-2">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/entstehung/claude-code-diff.png`}
              alt={tx("Terminal-Ausschnitt: Claude Code ändert eigenständig CSS-Variablen in app/globals.css, nachdem ich getippt hatte „mache den Kontrast zwischen Beruf und Studium noch etwas deutlicher“.", "Terminal excerpt: Claude Code changes CSS variables in app/globals.css on its own after I typed (in German) “make the contrast between job and degree a bit clearer”.")}
              width={1962}
              height={1196}
              className="w-full rounded-[5px] border-2 border-rule"
            />
            <figcaption className="text-sm text-ink-2">
              {tx("So sieht das in echt aus: Ich tippe „mache den Kontrast zwischen Beruf und Studium noch etwas deutlicher“. Claude Code findet selbstständig die richtigen CSS-Variablen in", "This is what it really looks like: I type (in German) “make the contrast between job and degree a bit clearer”. Claude Code finds the right CSS variables in")}{" "}
              <code className="text-[0.85em]">app/globals.css</code> {tx("und ändert sie.", "on its own and changes them.")}
            </figcaption>
          </figure>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Der eigentlich wichtige Teil: Ich musste trotzdem ständig eingreifen", "The part that really matters: I still had to step in all the time")}
          </h2>
          <p>
            {tx("Und hier wird es spannend, auch für das, worum es in diesem Tool geht. Claude Code konnte den Code schreiben. Aber ob die", "And this is where it gets interesting, also for what this tool is about. Claude Code could write the code. But whether the")}{" "}
            <em>{tx("Inhalte", "content")}</em> {tx("stimmten, musste ich beurteilen. Ein Beispiel: Als die Berufe fertig kalibriert waren, stand Physiotherapeut bei rund 40 % KI-Anteil. Mein Kommentar dazu, ziemlich genau so getippt: „dein Ernst???? Wie soll man so viel KI in den Beruf bringen. Der Beruf bleibt natürlich ganz klar beim Menschen!“", "was right was up to me to judge. One example: when the jobs had their first values, physiotherapist stood at around 40% AI. My comment, typed pretty much like this: “are you serious???? How are you supposed to get that much AI into this job. Of course this job clearly stays with people!”")}
          </p>
          <p>
            {tx("Das Modell hatte einfach alle Aufgaben gleich gewichtet: Dokumentation und Abrechnung genauso stark wie die eigentliche Behandlung am Patienten. Rechnerisch nicht falsch, inhaltlich aber Unsinn: Zwei Verwaltungsaufgaben von damals acht ziehen den Schnitt nach oben, obwohl sie im echten Arbeitsalltag einer Physiotherapeutin einen Bruchteil der Zeit ausmachen. Erst mein Widerspruch hat dazu geführt, dass die Werte neu und realistischer kalibriert wurden. Danach habe ich", "The model had simply given all tasks the same weight: documentation and billing counted as much as the actual treatment of patients. Not wrong as a calculation, but nonsense in substance: two administrative tasks out of eight back then pull up the average, although they take up a fraction of a physiotherapist's real working day. Only my objection led to new, more realistic values. After that, I looked through")} <em>{tx("jeden einzelnen", "every single one")}</em>{" "}
            {tx("der damals rund 350 Werte noch einmal durchgeschaut.", "of the roughly 350 values there were at the time.")}
          </p>
          <p>
            {tx("Genau das ist die Lektion, die auch bei den", "This is exactly the lesson that keeps coming up in the")}{" "}
            <Link
              href="/erkenntnisse"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              {tx("Erkenntnissen", "insights")}
            </Link>{" "}
            {tx("aus diesem Tool immer wieder auftaucht: KI kann heute enorm viel", "from this tool: AI can")}
            <em> {tx("ausführen", "carry out")}</em>{tx(". Ob das Ergebnis stimmt, taugt oder Sinn ergibt, entscheidet trotzdem ein Mensch, der genau hinschaut und nachfragt.", " an enormous amount today. Whether the result is right, useful or makes sense is still decided by a person who looks closely and asks questions.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Ein paar Zahlen zum Prozess", "A few numbers about the process")}
          </h2>
          <p>
            {tx("Von der ersten Zeile Code bis zu dieser Version: rund 100 Commits über einige Wochen (die erste Version stand nach wenigen Tagen), fast alle direkt live geschaltet, sobald sie funktionierten. Kein Entwicklungsteam, kein Lastenheft. Nur ein Chat mit einem KI-Modell, das direkt im Code arbeitet, und ich als jemand, der ständig nachgehakt hat: „nein, überleg nochmal“, „das ergibt keinen Sinn, warum ist das so eingeordnet?“, „schau dir das nochmal genau an“.", "From the first line of code to this version: around 100 commits over a few weeks (the first version was there after a few days), almost all of them put online as soon as they worked. No development team, no written specification. Just a chat with an AI model that works directly in the code, and me as somebody who kept pushing: “no, think again”, “that makes no sense, why is this rated like that?”, “take another close look at that”.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Was das für euch bedeutet", "What this means for you")}
          </h2>
          <p>
            {tx("Der Punkt hier ist nicht „schaut her, wie schnell KI ein Tool bauen kann“, auch wenn das beeindruckend ist. Der Punkt ist: Wer heute mit KI arbeitet, muss trotzdem", "The point here isn't “look how fast AI can build a tool”, impressive as that is. The point is: if you work with AI today, you still have to")} <em>{tx("wissen", "know")}</em>{tx(", worüber sie oder er urteilt. Ich musste über Berufe und Studiengänge nachdenken, um die KI-generierten Werte zu hinterfragen. Ohne dieses eigene Urteilsvermögen wäre am Ende nur eine hübsch aussehende, aber inhaltlich falsche Seite rausgekommen.", " what you are judging. I had to think about jobs and degrees to question the values the AI came up with. Without judgment of my own, the result would have been a page that looks nice but gets the content wrong.")}
          </p>
          <p>
            {tx("Das gilt für euch genauso, egal ob ihr später mit KI programmiert, schreibt oder recherchiert: Sie liefert einen ersten Entwurf, oft einen richtig guten. Ob er stimmt, bleibt eure Aufgabe.", "The same goes for you, whether you later use AI for programming, writing or research: it delivers a first draft, often a really good one. Whether it's right remains your job.")}
          </p>
        </section>

        <section className="space-y-2 border-t-2 border-rule pt-6 text-sm">
          <p>
            {tx("Mehr zu Claude Code:", "More about Claude Code:")}{" "}
            <a
              href="https://claude.com/product/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              claude.com/product/claude-code
            </a>
            {tx(". Woher die Inhalte dieses Tools kommen, steht auf der", ". Where the content of this tool comes from is described on the")}{" "}
            <Link
              href="/methodik"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              {tx("Methodik-Seite", "methods page")}
            </Link>
            .
          </p>
        </section>

        <p className="pt-2 text-sm text-ink-2">{tx("Bis zum nächsten Mal, Euer Max", "Until next time, yours, Max")}</p>
      </div>
    </div>
  );
}
