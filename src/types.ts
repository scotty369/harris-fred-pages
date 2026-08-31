export interface FredObservation {
  date: string;
  value: number | null;
}

export interface SeriesDefinition {
  id: string; // FRED series ID
  label: string; // Display name
  unit: string; // Units shown on the chart / card
  category: "materials" | "labor" | "financing" | "activity";
  description: string; // Why this matters to a construction company
  format: "index" | "percent" | "thousands" | "level";
}

export interface SeriesResult {
  definition: SeriesDefinition;
  observations: FredObservation[];
  latestValue: number | null;
  latestDate: string | null;
  previousValue: number | null;
  changePct: number | null;
  loading: boolean;
  error: string | null;
}
