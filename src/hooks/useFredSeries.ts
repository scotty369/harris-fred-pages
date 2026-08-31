import { useEffect, useState } from "react";
import type { FredObservation, SeriesDefinition, SeriesResult } from "../types";

interface FredApiResponse {
  observations: { date: string; value: string }[];
}

const FRED_API_KEY = import.meta.env.VITE_FRED_API_KEY as string | undefined;
const FRED_BASE_URL = "https://api.stlouisfed.org/fred/series/observations";

function fiveYearsAgoISODate(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 5);
  return d.toISOString().slice(0, 10);
}

function toResult(
  definition: SeriesDefinition,
  observations: FredObservation[],
  loading: boolean,
  error: string | null
): SeriesResult {
  const valid = observations.filter((o) => o.value !== null);
  const latest = valid.at(-1) ?? null;
  const previous = valid.at(-2) ?? null;
  const changePct =
    latest && previous && previous.value !== null && previous.value !== 0 && latest.value !== null
      ? ((latest.value - previous.value) / Math.abs(previous.value)) * 100
      : null;

  return {
    definition,
    observations,
    latestValue: latest?.value ?? null,
    latestDate: latest?.date ?? null,
    previousValue: previous?.value ?? null,
    changePct,
    loading,
    error,
  };
}

/** Fetches one FRED series (last ~5 years) via the /api/fred proxy. */
export function useFredSeries(definition: SeriesDefinition): SeriesResult {
  const [result, setResult] = useState<SeriesResult>(() =>
    toResult(definition, [], true, null)
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!FRED_API_KEY) {
        setResult(
          toResult(definition, [], false, "Missing VITE_FRED_API_KEY — set it in your .env file.")
        );
        return;
      }

      setResult((prev) => ({ ...prev, loading: true, error: null }));
      try {
        const url = new URL(FRED_BASE_URL);
        url.searchParams.set("series_id", definition.id);
        url.searchParams.set("api_key", FRED_API_KEY);
        url.searchParams.set("file_type", "json");
        url.searchParams.set("observation_start", fiveYearsAgoISODate());

        const res = await fetch(url.toString());
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }
        const data: FredApiResponse = await res.json();
        const observations: FredObservation[] = data.observations.map((o) => ({
          date: o.date,
          value: o.value === "." ? null : Number(o.value),
        }));
        if (!cancelled) {
          setResult(toResult(definition, observations, false, null));
        }
      } catch (err) {
        if (!cancelled) {
          setResult(
            toResult(
              definition,
              [],
              false,
              err instanceof Error
                ? `${err.message} — FRED may be blocking direct browser requests (CORS). See README.`
                : "Failed to load series"
            )
          );
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [definition]);

  return result;
}
