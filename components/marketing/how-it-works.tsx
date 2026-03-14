import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CTA_LABELS } from "@/lib/content/brand";

const steps = [
  {
    title: "Input Real Numbers",
    body: "No vanity metrics. You will face the CAC, churn rate, and hold times that most founders ignore until it is too late.",
  },
  {
    title: "Visualize the Gap",
    body: "See the bridge between where you are and where you need to be. Understand which month the cash runs out — before it does.",
  },
  {
    title: "Build the Blueprint",
    body: "Get a tailored infrastructure plan: the specific tools that solve your model's actual bottlenecks.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="text-2xl font-bold text-slate-900">
        A simple workflow. Serious outputs.
      </h2>
      <div className="mt-12 grid gap-12 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title}>
            <span className="text-sm font-medium text-indigo-600">
              Step {i + 1}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              {step.title}
            </h3>
            <p className="mt-2 text-slate-600">{step.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-12">
        <Button asChild>
          <Link href="/#models">{CTA_LABELS.startSimulation}</Link>
        </Button>
      </div>
    </section>
  );
}
