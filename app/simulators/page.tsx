import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { VERTICALS } from "@/lib/content/models";
import { buildMetadata, SIMULATOR_HUB_META } from "@/lib/seo/metadata";

export const metadata = buildMetadata(SIMULATOR_HUB_META);

export default function SimulatorsHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20">
      <h1 className="text-3xl font-bold text-slate-900">
        Five simulators. One standard: reality.
      </h1>
      <h2 className="mt-4 text-xl text-slate-600">
        Choose your model to open the full interactive simulator.
      </h2>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VERTICALS.map((v) => (
          <Link key={v.slug} href={`/simulators/${v.slug}`}>
            <Card className="h-full transition-all hover:border-indigo-300 hover:shadow-md">
              <CardContent className="p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {v.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  {v.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{v.subtitle}</p>
                <p className="mt-4 text-sm font-medium text-indigo-600">
                  Open simulator →
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <p className="mt-12 max-w-2xl text-slate-600">
        HustleCheck Pro Simulators are full interactive financial models for the
        five most common digital business models. Each simulator lets you
        adjust inputs in real time and see 24-month projections for cashflow,
        growth, and unit economics. Used by solopreneurs, agency owners, and
        indie founders to validate business models before committing capital.
      </p>
    </div>
  );
}
