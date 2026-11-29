"use client";

import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { useTranslations } from "next-intl";

import { FilterPsychologists } from "@/src/4-features/filter-psychologists";
import {
  filterPsychologists,
  type Psychologist,
  PsychologistCard,
  type PsychologistFilters,
} from "@/src/5-entities/psychologist";
import { Button, EmptyState } from "@/src/6-shared/ui";

const INITIAL_FILTERS: PsychologistFilters = { topics: [], format: "any" };

export function PsychologistCatalog({ psychologists }: { psychologists: Psychologist[] }) {
  const t = useTranslations("Catalog");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const visible = useMemo(() => filterPsychologists(psychologists, filters), [psychologists, filters]);

  return (
    <div className="flex flex-col gap-6">
      <FilterPsychologists value={filters} onChange={setFilters} />
      <p className="text-sm text-[var(--teal)]/60" aria-live="polite">{t("count", { count: visible.length })}</p>
      {visible.length === 0 ? (
        <EmptyState
          icon={<SearchX />}
          title={t("empty.title")}
          description={t("empty.text")}
          action={<Button variant="secondary" size="sm" onClick={() => setFilters(INITIAL_FILTERS)}>{t("empty.reset")}</Button>}
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((psychologist) => (
            <li key={psychologist.slug}>
              <PsychologistCard psychologist={psychologist} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
