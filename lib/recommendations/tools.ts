/**
 * Tool recommendations by bottleneck and vertical.
 * Used by results pages to show tailored toolkit.
 */

import type { VerticalSlug } from "@/lib/content/models";

export type BottleneckType =
  | "acquisition"
  | "churn"
  | "cashflow"
  | "operational"
  | "conversion"
  | "retention"
  | "growth";

export interface ToolRecommendation {
  name: string;
  tag: "Essential" | "Recommended" | "Scale";
  benefit: string;
  cta: string;
  url: string;
}

export function getToolsForBottleneck(
  _vertical: VerticalSlug,
  _bottleneck: BottleneckType,
  _answers: Record<string, string | number>
): ToolRecommendation[] {
  // Phase 5 will implement full logic
  return [];
}

export function addUtmParams(
  url: string,
  vertical: string,
  toolName: string,
  campaign: string = "results"
): string {
  const u = new URL(url, "https://hustlecheck.io");
  u.searchParams.set("utm_source", "hustlecheck.io");
  u.searchParams.set("utm_medium", "affiliate");
  u.searchParams.set("utm_campaign", `${vertical}_${campaign}`);
  u.searchParams.set("utm_content", toolName.replace(/\s+/g, "_").toLowerCase());
  return u.toString();
}
