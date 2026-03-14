import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CTA_LABELS } from "@/lib/content/brand";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="rounded-lg border border-slate-200 bg-white p-12 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">
          Ready to know if your numbers work?
        </h2>
        <p className="mt-4 text-slate-600">
          Run your simulation in under 60 seconds. Free, no signup required.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/#models">{CTA_LABELS.startSimulation}</Link>
        </Button>
      </div>
    </section>
  );
}
