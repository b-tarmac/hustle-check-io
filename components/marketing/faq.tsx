"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is HustleCheck just a business calculator?",
    a: "No. It is a simulation engine. Unlike static calculators, HustleCheck models the compounding mechanics that determine real outcomes: monthly churn reducing your subscriber base, payout hold periods creating cashflow gaps, and non-billable hours compressing your real margin. The results reflect how these variables interact over time, not just a single snapshot.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. You can run any simulation instantly without signing up. A free account (or one-time Pro purchase) unlocks saved scenarios, scenario comparison, and PDF exports.",
  },
  {
    q: "What if I do not know my exact numbers?",
    a: "Start with your best estimate. The simulator is designed to show sensitivity — which inputs have the biggest impact on your outcome. This helps you focus on the variables that actually matter, rather than trying to be precise about everything upfront.",
  },
  {
    q: "How are tool recommendations chosen?",
    a: "Recommendations are generated dynamically based on your simulation output. We identify your primary bottleneck (for example: customer acquisition, churn, cashflow timing, or operational efficiency) and recommend the specific tools that address it. We earn an affiliate commission if you sign up through our links. This is fully disclosed on our affiliate disclosure page and does not affect which tools we recommend.",
  },
  {
    q: "What is the Pro upgrade?",
    a: "Pro is a one-time purchase ($29) that unlocks scenario comparison (best / base / worst case), extended 36-month forecasts, PDF and CSV exports, and saved scenarios. There is no subscription. Pay once, use forever.",
  },
  {
    q: "Which business models does HustleCheck support?",
    a: "HustleCheck currently supports five business models: SaaS and app businesses, service agencies and freelancers, e-commerce and dropshipping, info products and online courses, and newsletter or media businesses. Each has a dedicated simulator with model-specific metrics and recommendations.",
  },
];

export function FAQ() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <h2 className="text-2xl font-bold text-slate-900">
        Frequently asked questions
      </h2>
      <Accordion type="single" collapsible className="mt-8">
        {faqs.map((faq) => (
          <AccordionItem key={faq.q} value={faq.q}>
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent>{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
