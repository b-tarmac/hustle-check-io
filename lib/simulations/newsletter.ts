/**
 * Newsletter simulation engine.
 */

import type { QuizAnswers } from "@/lib/state/quiz-state";
import type { ResultsOutput } from "./types";

const CHURN_BY_Q5: Record<string, number> = {
  low: 0.5,
  medium: 2,
  high: 4,
};

export function runNewsletter(answers: QuizAnswers): ResultsOutput {
  const currentSubs = Number(answers.q3 ?? 1000);
  const monthlyNewSubs = Number(answers.q4 ?? 200);
  const churnRatePct = CHURN_BY_Q5[String(answers.q5 ?? "medium")] ?? 2;
  const sponsorshipCpm = 25;
  const sponsorshipsPerMonth = 2;
  const productRevenue = 500;
  const opex = 100;

  const subscriberCeiling =
    churnRatePct > 0 ? monthlyNewSubs / (churnRatePct / 100) : 999999;
  const monthsToCeiling =
    churnRatePct > 0
      ? Math.ceil(
          Math.log(
            (subscriberCeiling - currentSubs) / monthlyNewSubs + 1
          ) / Math.log(1 + monthlyNewSubs / Math.max(1, currentSubs))
        ) || 24
      : 24;
  const revenueAtCeiling =
    (subscriberCeiling / 1000) * sponsorshipCpm * sponsorshipsPerMonth +
    productRevenue;
  const monthlyChurnLoss =
    (currentSubs * (churnRatePct / 100) / 1000) * sponsorshipCpm * sponsorshipsPerMonth;

  const subs: number[] = [];
  let s = currentSubs;
  for (let m = 0; m < 24; m++) {
    const churned = s * (churnRatePct / 100);
    const netNew = monthlyNewSubs - churned;
    s = Math.max(0, s + netNew);
    subs.push(s);
  }

  let classification: "strong" | "caution" | "highRisk" = "strong";
  if (subscriberCeiling < 5000 || monthsToCeiling > 18) classification = "caution";
  if (subscriberCeiling < 2000) classification = "highRisk";

  const interpretation = `At your current growth and churn, you will plateau at ~${Math.round(subscriberCeiling).toLocaleString()} subscribers in ~${monthsToCeiling} months.`;

  const chartData = subs.map((s, i) => ({
    month: i + 1,
    Subscribers: Math.round(s),
  }));

  const analysis = `At your current growth rate and churn, you will mathematically plateau at ${Math.round(subscriberCeiling).toLocaleString()} subscribers in approximately ${monthsToCeiling} months. At that size, your estimated monthly sponsorship revenue is $${Math.round(revenueAtCeiling).toLocaleString()}. Your primary constraint is subscriber retention — a consistent publishing cadence and a clear value proposition for existing readers is more valuable than new growth tactics at this stage.`;

  return {
    anchorMetric: {
      label: "Your Subscriber Ceiling",
      value: Math.round(subscriberCeiling).toLocaleString(),
      classification,
      interpretation,
    },
    kpiTiles: [
      { label: "Monthly Revenue at Ceiling", value: `$${Math.round(revenueAtCeiling).toLocaleString()}`, benchmark: "" },
      { label: "Months to Ceiling", value: monthsToCeiling, benchmark: "" },
      { label: "Monthly Churn Loss", value: `$${Math.round(monthlyChurnLoss)}`, benchmark: "" },
    ],
    chartData,
    chartType: "line",
    analysis,
    primaryConstraint: "Subscriber retention",
    bottleneck: "retention",
  };
}
