import Script from "next/script";
import { buildMetadata, HOMEPAGE_META } from "@/lib/seo/metadata";
import {
  Hero,
  ModelSelector,
  WhyHustleCheck,
  HowItWorks,
  ResultsPreview,
  FiveSimulators,
  TrustStrip,
  FAQ,
  FinalCta,
} from "@/components/marketing";
import { webApplicationSchema, faqSchema } from "@/lib/seo/schema";

const faqItems = [
  {
    question: "Is HustleCheck just a calculator?",
    answer:
      "No. HustleCheck is a simulation engine that models real-world mechanics: churn compounding, cashflow timing, payout delays, and operational drag — not just static formulas.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No. You can run any simulation instantly without signing up. A free account (or one-time Pro purchase) unlocks saved scenarios, scenario comparison, and PDF exports.",
  },
  {
    question: "What if I do not know my exact numbers?",
    answer:
      "Start with your best estimate. The simulator is designed to show sensitivity — which inputs have the biggest impact on your outcome.",
  },
  {
    question: "How are tool recommendations chosen?",
    answer:
      "Recommendations are generated dynamically based on your simulation output. We identify your primary bottleneck and recommend the specific tools that address it. We earn an affiliate commission if you sign up through our links.",
  },
  {
    question: "What is the Pro upgrade?",
    answer:
      "Pro is a one-time purchase ($29) that unlocks scenario comparison, extended 36-month forecasts, PDF and CSV exports, and saved scenarios. Pay once, use forever.",
  },
  {
    question: "Which business models does HustleCheck support?",
    answer:
      "HustleCheck supports five business models: SaaS and app businesses, service agencies, e-commerce and dropshipping, info products and online courses, and newsletter or media businesses.",
  },
];

export const metadata = buildMetadata(HOMEPAGE_META);

export default function HomePage() {
  const webAppSchema = webApplicationSchema();
  const faqSchemaData = faqSchema(faqItems);

  return (
    <>
      <Script
        id="webapp-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }}
      />
      <Hero />
      <ModelSelector />
      <WhyHustleCheck />
      <HowItWorks />
      <ResultsPreview />
      <FiveSimulators />
      <TrustStrip />
      <FAQ />
      <FinalCta />
    </>
  );
}
