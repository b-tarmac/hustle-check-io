"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { AnchorMetric } from "./anchor-metric";
import { KpiTiles } from "./kpi-tiles";
import { ResultsChart } from "@/components/charts/results-chart";
import { AnalysisBlock } from "./analysis-block";
import { ProBridge } from "./pro-bridge";
import { ToolkitBlock } from "./toolkit-block";
import { ProUpgradePrompt } from "./pro-upgrade-prompt";
import { runSimulation } from "@/lib/simulations";
import { decodeQuizAnswers } from "@/lib/state/quiz-state";
import type { VerticalSlug } from "@/lib/content/models";
import { track } from "@/lib/analytics/track";
import { useEffect } from "react";

interface ResultsClientProps {
  vertical: VerticalSlug;
}

export function ResultsClient({ vertical }: ResultsClientProps) {
  const searchParams = useSearchParams();
  const answers = useMemo(
    () => decodeQuizAnswers(searchParams),
    [searchParams]
  );

  const output = useMemo(
    () => runSimulation(vertical, answers),
    [vertical, answers]
  );

  useEffect(() => {
    track("results_viewed", {
      model: vertical,
      outcomeClassification: output.anchorMetric.classification,
      anchorMetricValue: output.anchorMetric.value,
    });
  }, [vertical, output.anchorMetric.classification, output.anchorMetric.value]);

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12">
      <AnchorMetric {...output.anchorMetric} />
      <KpiTiles tiles={output.kpiTiles} />
      <ResultsChart data={output.chartData} type={output.chartType} />
      <AnalysisBlock
        analysis={output.analysis}
        primaryConstraint={output.primaryConstraint}
      />
      <ProBridge vertical={vertical} />
      <ToolkitBlock bottleneck={output.bottleneck} vertical={vertical} />
      <ProUpgradePrompt vertical={vertical} />
    </div>
  );
}
