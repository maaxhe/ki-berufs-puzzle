"use client";

import { tx } from "@/lib/sprache";

export default function PrintButton({ label = tx("Drucken", "Print") }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center rounded-[7px] border-2 border-ink px-4 py-2 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper print:hidden"
    >
      {label}
    </button>
  );
}
