import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy — HustleCheck",
  description:
    "HustleCheck privacy policy. Data collected, cookies, third-party services, data retention, and user rights.",
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: March 2026</p>
      <div className="mt-8 space-y-8 text-slate-600">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Data We Collect
          </h2>
          <p className="mt-2">
            We collect analytics events (page views, quiz interactions,
            simulation runs) to improve the product. No personally identifiable
            information (PII) is collected unless you make a Pro purchase (e.g.,
            email for payment). We do not require signup to use the free
            simulator.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-900">Cookies</h2>
          <p className="mt-2">
            We use cookies for analytics (e.g., PostHog) and to remember your
            preferences. You can disable cookies in your browser settings.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Third-Party Services
          </h2>
          <p className="mt-2">
            We use PostHog (analytics), LemonSqueezy (payments), and Vercel
            (hosting). Each has its own privacy policy. We do not sell your
            data.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            Data Retention
          </h2>
          <p className="mt-2">
            Analytics data is retained for up to 24 months. Payment data is
            retained as required by law for tax and accounting purposes.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-900">Your Rights</h2>
          <p className="mt-2">
            Under GDPR and CCPA, you have the right to access, correct, delete,
            or export your data. Contact us to exercise these rights.
          </p>
        </section>
      </div>
    </div>
  );
}
