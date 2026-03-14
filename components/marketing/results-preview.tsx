import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CTA_LABELS } from "@/lib/content/brand";

const features = [
  "One anchor metric — the single most important number for your model",
  "Three KPI tiles — supporting context (payback period, LTV:CAC, effective rate, etc.)",
  "A 24-month forecast chart — cashflow, revenue, or growth projection",
  "A short analysis — your biggest constraint, explained in plain language",
  "A recommended toolkit — tools that address your specific bottleneck",
];

export function ResultsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="text-2xl font-bold text-slate-900">
        Results you can act on.
      </h2>
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <ul className="space-y-4">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-slate-600">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
              {f}
            </li>
          ))}
        </ul>
        <Card className="flex items-center justify-center p-12">
          <div className="text-center text-slate-400">
            <p className="text-sm">Results dashboard preview</p>
            <p className="mt-2 text-xs">(Sample mockup)</p>
          </div>
        </Card>
      </div>
      <div className="mt-8">
        <Button asChild variant="outline">
          <Link href="/quiz/saas">{CTA_LABELS.seeSampleResult}</Link>
        </Button>
      </div>
    </section>
  );
}
