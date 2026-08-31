import { CATEGORY_LABELS, SERIES } from "./seriesConfig";
import { useFredSeries } from "./hooks/useFredSeries";
import { CategorySection } from "./components/CategorySection";
import type { SeriesDefinition } from "./types";

function useAllSeries() {
  // Each series gets its own hook instance/fetch — fine at this scale (~10 series).
  return SERIES.map((def) => useFredSeries(def));
}

export default function App() {
  const results = useAllSeries();

  const categories = Array.from(new Set(SERIES.map((s) => s.category))) as SeriesDefinition["category"][];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-wide text-indigo-500">
            Manufacturing Infrastructure &amp; Supply Chain
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Construction Economic Indicators</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">
            Live economic data from FRED (Federal Reserve Economic Data), curated for material costs,
            labor, financing, and construction activity trends.
          </p>
        </header>

        {categories.map((cat) => (
          <CategorySection
            key={cat}
            title={CATEGORY_LABELS[cat]}
            results={results.filter((r) => r.definition.category === cat)}
          />
        ))}

        <footer className="mt-8 text-[11px] text-slate-400">
          Source: Federal Reserve Bank of St. Louis (FRED®). Data fetched server-side via a proxy
          function to keep the FRED API key private.
        </footer>
      </div>
    </div>
  );
}
