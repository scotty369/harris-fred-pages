import type { SeriesDefinition, SeriesResult } from "../types";
import { SeriesCard } from "./SeriesCard";

export function CategorySection({
  title,
  results,
}: {
  title: string;
  results: SeriesResult[];
}) {
  if (results.length === 0) return null;
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {results.map((r) => (
          <SeriesCard key={r.definition.id} result={r} />
        ))}
      </div>
    </section>
  );
}

export type { SeriesDefinition };
