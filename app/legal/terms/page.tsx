import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Terms of Use — HustleCheck",
  description:
    "HustleCheck terms of use. No financial advice disclaimer, simulation accuracy, Pro purchase terms, acceptable use.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Terms of Use</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: March 2026</p>
      <div className="mt-8 space-y-8 text-slate-600">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            No Financial Advice
          </h2>
          <p className="mt-2">
            HustleCheck simulations are for planning purposes only and do not
            constitute financial, investment, or business advice. You should
            consult qualified professionals before making business decisions.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Simulation Accuracy
          </h2>
          <p className="mt-2">
            Simulations are based on assumptions you provide. Results may vary
            from real-world outcomes. We do not guarantee accuracy of forecasts
            or projections.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Pro Purchase Terms
          </h2>
          <p className="mt-2">
            Pro is a one-time purchase. Refunds are available within 14 days of
            purchase. After 14 days, no refunds are offered. Pro features are
            provided as-is.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Acceptable Use
          </h2>
          <p className="mt-2">
            You agree not to use HustleCheck for illegal purposes, to
            circumvent access controls, or to abuse the service. We reserve the
            right to suspend or terminate access for violations.
          </p>
        </section>
      </div>
    </div>
  );
}
