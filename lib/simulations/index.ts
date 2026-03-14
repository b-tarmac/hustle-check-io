import type { VerticalSlug } from "@/lib/content/models";
import type { QuizAnswers } from "@/lib/state/quiz-state";
import type { ResultsOutput } from "./types";
import { runSaaS } from "./saas";
import { runAgency } from "./agency";
import { runEcommerce } from "./ecommerce";
import { runInfoProducts } from "./info-products";
import { runNewsletter } from "./newsletter";

const runners: Record<VerticalSlug, (answers: QuizAnswers) => ResultsOutput> = {
  saas: runSaaS,
  agency: runAgency,
  ecommerce: runEcommerce,
  "info-products": runInfoProducts,
  newsletter: runNewsletter,
};

export function runSimulation(
  vertical: VerticalSlug,
  answers: QuizAnswers
): ResultsOutput {
  const fn = runners[vertical];
  if (!fn) throw new Error(`Unknown vertical: ${vertical}`);
  return fn(answers);
}

export { runSaaS, runAgency, runEcommerce, runInfoProducts, runNewsletter };
export type { ResultsOutput, KpiTile, ChartDataPoint, Classification } from "./types";
