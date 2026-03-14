/**
 * Info Products simulation engine.
 */

import type { QuizAnswers } from "@/lib/state/quiz-state";
import type { ResultsOutput } from "./types";

export function runInfoProducts(answers: QuizAnswers): ResultsOutput {
  const costPerLead = 8;
  const monthlyAdBudget = Number(answers.q5 ?? 2000);
  const showUpRate = 35;
  const conversionRate = 15;
  const aov = Number(answers.q3 ?? 297);
  const refundRate = 12;
  const organicLeads = String(answers.q6) === "established" ? 100 : String(answers.q6) === "small" ? 20 : 0;

  const paidLeads = monthlyAdBudget > 0 && costPerLead > 0 ? monthlyAdBudget / costPerLead : 0;
  const totalLeads = paidLeads + organicLeads;
  const attendees = totalLeads * (showUpRate / 100);
  const buyers = attendees * (conversionRate / 100);
  const grossRevenue = buyers * aov;
  const refunds = grossRevenue * (refundRate / 100);
  const netRevenue = grossRevenue - refunds - monthlyAdBudget;
  const costPerAttendee = attendees > 0 ? monthlyAdBudget / attendees : 0;
  const revenuePerLead = totalLeads > 0 ? netRevenue / totalLeads : 0;
  const breakEvenConversion =
    attendees > 0 && aov > 0
      ? (monthlyAdBudget / (attendees * aov)) * 100
      : 0;

  let classification: "strong" | "caution" | "highRisk" = "strong";
  if (netRevenue < 0 || breakEvenConversion > conversionRate) classification = "highRisk";
  else if (netRevenue < 1000) classification = "caution";

  const interpretation =
    netRevenue >= 0
      ? `Net profit per launch: $${Math.round(netRevenue).toLocaleString()}.`
      : "Your launch math does not yet work at current CPL and conversion.";

  const chartData = [
    { month: 1, Leads: Math.round(totalLeads) },
    { month: 2, "Show-ups": Math.round(attendees) },
    { month: 3, Buyers: Math.round(buyers) },
    { month: 4, "Net Profit": Math.round(netRevenue) },
  ];

  const analysis = `At your current CPL and conversion rate, you are generating $${Math.round(revenuePerLead)} in revenue per lead. Your refund rate is the single largest drain on net profit. Your primary constraint is offer-to-audience fit — consider validating pricing with an organic launch before scaling with paid ads.`;

  return {
    anchorMetric: {
      label: "Net Profit Per Launch",
      value: `$${Math.round(netRevenue).toLocaleString()}`,
      classification,
      interpretation,
    },
    kpiTiles: [
      { label: "Cost Per Attendee", value: `$${Math.round(costPerAttendee)}`, benchmark: "" },
      { label: "Break-Even Conversion", value: `${breakEvenConversion.toFixed(1)}%`, benchmark: "" },
      { label: "Revenue Per Lead", value: `$${Math.round(revenuePerLead)}`, benchmark: "" },
    ],
    chartData,
    chartType: "bar",
    analysis,
    primaryConstraint: "Offer-to-audience fit",
    bottleneck: "conversion",
  };
}
