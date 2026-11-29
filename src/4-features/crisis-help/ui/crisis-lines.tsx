import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { CRISIS_LINES } from "@/src/6-shared/config";

export function CrisisLines() {
  const t = useTranslations("CrisisHelp.lines");

  return (
    <ul className="flex flex-col gap-2">
      {CRISIS_LINES.map((line) => (
        <li key={line.id}>
          <a
            href={line.href}
            className="flex items-center gap-3 rounded-2xl bg-white p-4 transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-[var(--clay)]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--clay-soft)] text-[var(--clay-deep)]">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            {/* Broj je u istoj koloni kao naziv — na uskim ekranima se ne preklapa sa tekstom */}
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-[var(--night)]">{t(`${line.id}.name`)}</span>
              <span className="block whitespace-nowrap font-display text-xl text-[var(--night)]">{line.phone}</span>
              <span className="block text-xs text-[var(--night)]/75">{t(`${line.id}.description`)} · {line.hours}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
