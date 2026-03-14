import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { VERTICALS } from "@/lib/content/models";
import { CTA_LABELS } from "@/lib/content/brand";

const simulatorDescriptions: Record<string, string> = {
  saas: "Model MRR growth, monthly churn, CAC, payback period, and LTV:CAC ratio. Find your break-even month and understand how unit economics scale — or collapse — over 24 months. The essential SaaS financial model for early-stage builders.",
  agency: "Calculate your real effective hourly rate, maximum client capacity, and the month you need to hire. Understand the difference between revenue and profit when contractor costs, non-billable hours, and admin drag are accounted for.",
  ecommerce: "Stress-test your ROAS assumptions, gross margin, and payout delays. See the cashflow gap created by supplier payments, platform hold periods, and ad spend before revenue lands. Calculate your true net margin and break-even ROAS.",
  "info-products": "Model your entire funnel: cost per lead, show-up rate, close rate, average order value, and refund rate. Find out whether your launch math works on cold traffic — before you spend on ads.",
  newsletter: "Simulate your subscriber ceiling: the point where monthly growth equals monthly churn. Forecast sponsorship CPM revenue, digital product income, and time-to-goal. Essential for media founders building on Beehiiv or Substack.",
};

const simulatorTitles: Record<string, string> = {
  saas: "SaaS Growth Simulator",
  agency: "Agency Profitability Calculator",
  ecommerce: "Dropshipping & E-commerce Cash Flow Model",
  "info-products": "Info Product & Course Launch Calculator",
  newsletter: "Newsletter Revenue & Subscriber Growth Model",
};

export function FiveSimulators() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="text-2xl font-bold text-slate-900">
        Five simulators. One standard: reality.
      </h2>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {VERTICALS.map((v) => (
          <Card key={v.slug}>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                {simulatorTitles[v.slug]}
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                {simulatorDescriptions[v.slug]}
              </p>
              <Link
                href={`/simulators/${v.slug}`}
                className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                Open simulator →
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12">
        <Button asChild variant="outline">
          <Link href="/simulators">{CTA_LABELS.exploreAllSimulators}</Link>
        </Button>
      </div>
    </section>
  );
}
