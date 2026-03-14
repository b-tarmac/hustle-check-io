import { Card, CardContent } from "@/components/ui/card";
import { CLASSIFICATION_LABELS } from "@/lib/content/brand";
import type { Classification } from "@/lib/simulations/types";
import { cn } from "@/lib/utils";

interface AnchorMetricProps {
  label: string;
  value: string | number;
  classification: Classification;
  interpretation: string;
}

const badgeStyles: Record<Classification, string> = {
  strong: "bg-emerald-100 text-emerald-800 border-emerald-200",
  caution: "bg-orange-100 text-orange-800 border-orange-200",
  highRisk: "bg-rose-100 text-rose-800 border-rose-200",
};

const labelMap: Record<Classification, string> = {
  strong: CLASSIFICATION_LABELS.strong,
  caution: CLASSIFICATION_LABELS.caution,
  highRisk: CLASSIFICATION_LABELS.highRisk,
};

export function AnchorMetric({
  label,
  value,
  classification,
  interpretation,
}: AnchorMetricProps) {
  return (
    <Card>
      <CardContent className="p-8">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="mt-2 text-4xl font-bold text-slate-900">{value}</p>
        <span
          className={cn(
            "mt-4 inline-block rounded-full border px-3 py-1 text-sm font-medium",
            badgeStyles[classification]
          )}
        >
          {labelMap[classification]}
        </span>
        <p className="mt-4 text-slate-600">{interpretation}</p>
      </CardContent>
    </Card>
  );
}
