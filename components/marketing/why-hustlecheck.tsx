export function WhyHustleCheck() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="text-2xl font-bold text-slate-900">
        Built for clarity — not guesswork.
      </h2>
      <div className="mt-6 max-w-2xl space-y-4 text-slate-600">
        <p>
          Most business planning tools assume smooth, linear growth. They skip
          the mechanics that actually determine outcomes: subscriber churn, ad
          spend volatility, payout hold periods, and capacity limits.
        </p>
        <p>
          HustleCheck models these friction points so you understand what your
          business really looks like — before you commit time, capital, or team.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        {[
          "Real-world churn and retention modeling",
          "Cashflow latency and runway simulation",
          "Operational drag and capacity constraints",
        ].map((pill) => (
          <span
            key={pill}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm"
          >
            {pill}
          </span>
        ))}
      </div>
    </section>
  );
}
