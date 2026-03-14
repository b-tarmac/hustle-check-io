/**
 * E-commerce / Dropshipping simulation engine.
 */

import type { QuizAnswers } from "@/lib/state/quiz-state";
import type { ResultsOutput } from "./types";

export function runEcommerce(answers: QuizAnswers): ResultsOutput {
  const costPrice = Number(answers.cost ?? 15);
  const sellPrice = Number(answers.sell ?? 50);
  const dailyAdBudget = Number(answers.q5 ?? 100);
  const targetRoas = 2.5;
  const platformFeePct = 3;
  const refundRate = 5;
  const payoutHoldDays = String(answers.q6) === "no" ? 14 : 7;
  const startingCapital = 2000;

  const grossMargin = sellPrice > 0 ? (sellPrice - costPrice) / sellPrice : 0;
  const dailyAdRevenue = dailyAdBudget * targetRoas;
  const dailyTotalRevenue = dailyAdRevenue * 1.1;
  const dailyFees = dailyTotalRevenue * (platformFeePct / 100);
  const dailyRefunds = dailyTotalRevenue * (refundRate / 100);
  const dailyNetProfit =
    dailyTotalRevenue * grossMargin - dailyAdBudget - dailyFees - dailyRefunds;
  const breakEvenRoas =
    grossMargin > 0
      ? (dailyAdBudget + dailyFees) / (dailyAdBudget * grossMargin)
      : 999;

  const unitsPerDay = dailyTotalRevenue / sellPrice;
  const cashflowGap =
    (dailyAdBudget + costPrice * unitsPerDay) * payoutHoldDays - startingCapital;
  const trueNetMargin =
    dailyTotalRevenue > 0
      ? ((dailyNetProfit / dailyTotalRevenue) * 100)
      : 0;

  let classification: "strong" | "caution" | "highRisk" = "strong";
  if (trueNetMargin < 5 || cashflowGap > 5000) classification = "highRisk";
  else if (trueNetMargin < 10 || cashflowGap > 2000) classification = "caution";

  const supplyChain = String(answers.q2 ?? "china");
  const hasBusinessBank = String(answers.q6) === "yes";
  const interpretation = hasBusinessBank
    ? "Your true net margin accounts for all costs."
    : "Payout hold periods create a cashflow gap. A business bank account reduces this risk.";

  const chartData = Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    "Cash Balance": Math.round(
      startingCapital + dailyNetProfit * 30 * (i + 1) - Math.max(0, cashflowGap) * (i < 2 ? 1 : 0)
    ),
  }));

  const analysis = `With ${supplyChain === "china" ? "AliExpress" : "local"} sourcing and paid ads at your current daily budget, your cashflow gap peaks at $${Math.round(Math.max(0, cashflowGap)).toLocaleString()} due to payout hold periods. You are profitable on paper but cash-negative in practice. Your primary constraint is cashflow timing — a business banking account with faster settlement reduces this risk significantly.`;

  return {
    anchorMetric: {
      label: "Your True Net Margin",
      value: `${trueNetMargin.toFixed(1)}%`,
      classification,
      interpretation,
    },
    kpiTiles: [
      { label: "Break-Even ROAS", value: `${breakEvenRoas.toFixed(1)}x`, benchmark: "" },
      { label: "Peak Cashflow Gap", value: `$${Math.round(Math.max(0, cashflowGap)).toLocaleString()}`, benchmark: "" },
      { label: "Daily Net Profit", value: `$${Math.round(dailyNetProfit)}`, benchmark: "" },
    ],
    chartData,
    chartType: "area",
    analysis,
    primaryConstraint: "Cashflow timing",
    bottleneck: "cashflow",
  };
}
