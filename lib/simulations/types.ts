/**
 * Shared types for simulation outputs across all verticals.
 */

export type Classification = "strong" | "caution" | "highRisk";

export interface KpiTile {
  label: string;
  value: string | number;
  benchmark?: string;
}

export interface ChartDataPoint {
  month?: number;
  label?: string;
  stage?: string;
  value?: number;
  [key: string]: number | string | undefined;
}

export interface ResultsOutput {
  anchorMetric: {
    label: string;
    value: string | number;
    classification: Classification;
    interpretation: string;
  };
  kpiTiles: KpiTile[];
  chartData: ChartDataPoint[];
  chartType: "area" | "line" | "bar" | "stackedBar" | "waterfall" | "funnel";
  analysis: string;
  primaryConstraint: string;
  bottleneck: string;
}
