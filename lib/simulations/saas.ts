/**
 * SaaS simulation engine.
 * Maps quiz answers to inputs, runs 24-month projection.
 */

import type { QuizAnswers } from "@/lib/state/quiz-state";
import type { ResultsOutput } from "./types";

const ARPU_BY_ICP: Record<string, number> = {
  b2c: 15,
  prosumer: 80,
  b2b: 250,
};

const CHURN_BY_ICP: Record<string, number> = {
  b2c: 8,
  prosumer: 4,
  b2b: 2,
};

const RUNWAY_BY_Q4: Record<string, number> = {
  bootstrapped: 500,
  selffunded: 10000,
  funded: 50000,
};

const AD_SPEND_BY_Q5: Record<string, number> = {
  organic: 0,
  paid: 500,
  outbound: 300,
};

const ORGANIC_BY_Q6: Record<string, number> = {
  none: 0,
  small: 10,
  established: 50,
};

const CAC_BY_ICP: Record<string, number> = {
  b2c: 25,
  prosumer: 80,
  b2b: 400,
};

export function runSaaS(answers: QuizAnswers): ResultsOutput {
  const icp = String(answers.q3 ?? "prosumer");
  const arpu = ARPU_BY_ICP[icp] ?? 80;
  const churnRate = CHURN_BY_ICP[icp] ?? 4;
  const startingCapital = RUNWAY_BY_Q4[String(answers.q4 ?? "selffunded")] ?? 10000;
  const adSpend = AD_SPEND_BY_Q5[String(answers.q5 ?? "organic")] ?? 0;
  const organicSignups = ORGANIC_BY_Q6[String(answers.q6 ?? "none")] ?? 0;
  const cac = CAC_BY_ICP[icp] ?? 80;
  const expansionRevenue = 2;
  const annualPrepayPct = 20;
  const cogsPerUser = 2;

  const paidSignups: number[] = [];
  const newUsers: number[] = [];
  const churnedUsers: number[] = [];
  const activeUsers: number[] = [];
  const mrr: number[] = [];
  const costs: number[] = [];
  const cashBalance: number[] = [];

  let prevActive = 0;
  let prevCash = startingCapital;

  for (let m = 0; m < 24; m++) {
    const paid = adSpend > 0 && cac > 0 ? adSpend / cac : 0;
    paidSignups.push(paid);
    newUsers.push(paid + organicSignups);
    churnedUsers.push(prevActive * (churnRate / 100));
    const active = Math.max(0, prevActive + newUsers[m] - churnedUsers[m]);
    activeUsers.push(active);
    prevActive = active;

    const rev = active * arpu * (1 + expansionRevenue / 100);
    mrr.push(rev);
    const cost = adSpend + active * cogsPerUser;
    costs.push(cost);
    prevCash = prevCash + rev - cost;
    cashBalance.push(prevCash);
  }

  const grossMargin = 1 - cogsPerUser / arpu;
  const paybackPeriod = cac > 0 && arpu * grossMargin > 0
    ? cac / (arpu * grossMargin)
    : 999;
  const ltv = churnRate > 0 ? (arpu * grossMargin) / (churnRate / 100) : 0;
  const ltvCacRatio = cac > 0 ? ltv / cac : 0;
  const runway = costs[0] > mrr[0]
    ? startingCapital / (costs[0] - mrr[0])
    : 999;
  const breakEvenMonth = cashBalance.findIndex((c) => c > 0);
  const year1ARR = mrr.slice(0, 12).reduce((a, b) => a + b, 0);

  let classification: "strong" | "caution" | "highRisk" = "strong";
  let anchorLabel: string;
  let anchorValue: string | number;
  let interpretation: string;

  if (breakEvenMonth >= 0 && breakEvenMonth < 24 && breakEvenMonth < 12) {
    anchorLabel = "Break-Even Month";
    anchorValue = breakEvenMonth + 1;
    interpretation = `You reach break-even in month ${breakEvenMonth + 1}.`;
  } else {
    anchorLabel = "Estimated Year 1 ARR";
    anchorValue = `$${Math.round(year1ARR).toLocaleString()}`;
    interpretation = `Your projected Year 1 ARR is $${Math.round(year1ARR).toLocaleString()}.`;
  }

  if (ltvCacRatio < 1 || runway < 6) classification = "highRisk";
  else if (ltvCacRatio < 2 || runway < 12) classification = "caution";

  const chartData = cashBalance.map((c, i) => ({
    month: i + 1,
    "Cash Balance": Math.round(c),
    "Cumulative Expenses": Math.round(
      costs.slice(0, i + 1).reduce((a, b) => a + b, 0)
    ),
  }));

  const devStrategy = String(answers.q2 ?? "vibe");
  const runwayLabel = String(answers.q4 ?? "selffunded");
  const analysis = `As a ${runwayLabel === "bootstrapped" ? "bootstrapped" : ""} ${devStrategy === "vibe" ? "vibe coder" : "builder"} targeting ${icp === "b2c" ? "B2C users" : icp === "b2b" ? "B2B/Enterprise" : "prosumers"}, your primary constraint is churn compounding before you reach break-even. At your current pricing, you need monthly churn below ${churnRate + 2}% to avoid running out of runway. Your fastest lever is increasing ARPU — consider a higher-tier plan before launch.`;

  return {
    anchorMetric: {
      label: anchorLabel,
      value: anchorValue,
      classification,
      interpretation,
    },
    kpiTiles: [
      { label: "Payback Period", value: `${paybackPeriod.toFixed(1)} mo`, benchmark: "Target: under 12 months" },
      { label: "LTV:CAC Ratio", value: ltvCacRatio.toFixed(1), benchmark: "Target: 3x+" },
      { label: "Runway", value: `${runway.toFixed(0)} mo`, benchmark: "Target: 12+ months" },
    ],
    chartData,
    chartType: "area",
    analysis,
    primaryConstraint: "Churn compounding before break-even",
    bottleneck: "churn",
  };
}
