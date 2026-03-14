import { Card, CardContent } from "@/components/ui/card";

interface AnalysisBlockProps {
  analysis: string;
  primaryConstraint: string;
}

export function AnalysisBlock({ analysis, primaryConstraint }: AnalysisBlockProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <p className="text-slate-600">{analysis}</p>
        <p className="mt-4 font-semibold text-slate-900">
          Primary constraint: {primaryConstraint}
        </p>
      </CardContent>
    </Card>
  );
}
