import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BRAND, CTA_LABELS } from "@/lib/content/brand";

export function Hero() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        {BRAND.tagline}
      </h1>
      <p className="mt-6 text-lg text-slate-600">
        Most founders plan in a perfect world — zero churn, instant payouts, and
        100% efficiency. HustleCheck models reality: churn, cashflow timing,
        operational drag, and acquisition costs. So you can make better decisions
        before you spend a dollar.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/#models">{CTA_LABELS.startSimulation}</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/simulators">{CTA_LABELS.viewProSimulators}</Link>
        </Button>
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Free to use. No signup required. Results in under 60 seconds.
      </p>
    </section>
  );
}
