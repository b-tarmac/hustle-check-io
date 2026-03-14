import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure — HustleCheck",
  description:
    "HustleCheck participates in affiliate marketing. We recommend tools based on your simulation results. Affiliate links are disclosed.",
  path: "/legal/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Affiliate Disclosure</h1>
      <div className="mt-8 space-y-6 text-slate-600">
        <p>
          HustleCheck.io participates in affiliate marketing programs. When you
          click a link to a recommended tool on this site and make a purchase,
          we may earn a commission at no additional cost to you.
        </p>
        <p>
          All tool recommendations on HustleCheck are generated dynamically
          based on your simulation results. We recommend tools based on your
          identified bottleneck, not based on commission rate. Our affiliate
          relationships do not influence which tools appear in your results.
        </p>
        <p>
          Tools we recommend include but are not limited to: [list key partners
          here as they are added]. Each recommendation is accompanied by a
          disclosure where relevant.
        </p>
        <p>
          If you have questions about our affiliate relationships, contact us at [email].
        </p>
      </div>
    </div>
  );
}
