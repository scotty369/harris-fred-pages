import { Line, LineChart, ResponsiveContainer, Tooltip, YAxis } from "recharts";
import type { SeriesResult } from "../types";

function formatValue(value: number | null, format: SeriesResult["definition"]["format"]): string {
  if (value === null) return "—";
  switch (format) {
    case "percent":
      return `${value.toFixed(2)}%`;
    case "thousands":
      return `${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}K`;
    case "index":
      return value.toFixed(1);
    default:
      return value.toLocaleString(undefined, { maximumFractionDigits: 1 });
  }
}

export function SeriesCard({ result }: { result: SeriesResult }) {
  const { definition, observations, latestValue, latestDate, changePct, loading, error } = result;
  const chartData = observations.filter((o) => o.value !== null).slice(-36);
  const trendUp = changePct !== null && changePct > 0;
  const trendDown = changePct !== null && changePct < 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{definition.label}</h3>
          <p className="mt-0.5 text-xs text-slate-400">{definition.unit}</p>
        </div>
        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
          {definition.id}
        </span>
      </div>

      {error ? (
        <p className="mt-4 text-xs text-rose-500">{error}</p>
      ) : loading ? (
        <div className="mt-4 h-16 animate-pulse rounded-md bg-slate-100" />
      ) : (
        <>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {formatValue(latestValue, definition.format)}
            </span>
            {changePct !== null && (
              <span
                className={`text-xs font-medium ${
                  trendUp ? "text-emerald-600" : trendDown ? "text-rose-600" : "text-slate-400"
                }`}
              >
                {trendUp ? "▲" : trendDown ? "▼" : "•"} {Math.abs(changePct).toFixed(1)}%
              </span>
            )}
          </div>
          {latestDate && <p className="text-[11px] text-slate-400">as of {latestDate}</p>}

          <div className="mt-3 h-16">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <YAxis hide domain={["auto", "auto"]} />
                <Tooltip
                  formatter={(v: number) => formatValue(v, definition.format)}
                  labelFormatter={(l) => l}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      <p className="mt-3 text-[12px] leading-relaxed text-slate-500">{definition.description}</p>
    </div>
  );
}
