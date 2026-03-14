/**
 * Agency simulation engine.
 */

import type { QuizAnswers } from "@/lib/state/quiz-state";
import type { ResultsOutput } from "./types";

export function runAgency(answers: QuizAnswers): ResultsOutput {
  const retainer = Number(answers.q2 ?? 3000);
  const deliveryHours = Number(answers.q3 ?? 20);
  const nonBillableHoursPerWeek = Number(answers.q6 ?? 10);
  const clients = 3; // assume 3 for quiz
  const contractorCostPerHour = 0; // solo by default
  const opex = 500;

  const nonBillableMonthly = nonBillableHoursPerWeek * 4.33;
  const totalHours = deliveryHours * clients + nonBillableMonthly;
  const grossRevenue = retainer * clients;
  const contractorCost = deliveryHours * clients * contractorCostPerHour;
  const netProfit = grossRevenue - contractorCost - opex;
  const effectiveHourlyRate = totalHours > 0 ? netProfit / totalHours : 0;
  const maxCapacity = Math.floor((160 - nonBillableMonthly) / deliveryHours);
  const nonBillablePct = totalHours > 0 ? (nonBillableMonthly / totalHours) * 100 : 0;

  let classification: "strong" | "caution" | "highRisk" = "strong";
  if (effectiveHourlyRate < 50 || nonBillablePct > 40) classification = "highRisk";
  else if (effectiveHourlyRate < 80 || nonBillablePct > 30) classification = "caution";

  const interpretation =
    effectiveHourlyRate >= 80
      ? "Your effective hourly rate is healthy."
      : "Your effective hourly rate is lower than it appears due to non-billable hours.";

  const chartData = Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    Billable: deliveryHours * clients,
    "Non-billable": nonBillableMonthly,
    "Remaining capacity": Math.max(0, 160 - deliveryHours * clients - nonBillableMonthly),
  }));

  const analysis = `At your current retainer and fulfillment load, you are spending ${nonBillablePct.toFixed(0)}% of your working hours on unpaid admin and sales. Your effective hourly rate is lower than it appears. Your primary constraint is operational drag — automating invoicing and proposals is your fastest path to margin recovery.`;

  return {
    anchorMetric: {
      label: "Your Effective Hourly Rate",
      value: `$${Math.round(effectiveHourlyRate)}`,
      classification,
      interpretation,
    },
    kpiTiles: [
      { label: "Monthly Net Profit", value: `$${Math.round(netProfit).toLocaleString()}`, benchmark: "" },
      { label: "Max Client Capacity", value: maxCapacity, benchmark: "" },
      { label: "Non-billable % of Total", value: `${nonBillablePct.toFixed(0)}%`, benchmark: "Target: under 25%" },
    ],
    chartData,
    chartType: "stackedBar",
    analysis,
    primaryConstraint: "Operational drag",
    bottleneck: "operational",
  };
}
