import type { Metadata } from "next";

const SITE_URL = "https://hustlecheck.io";

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export function buildMetadata(meta: PageMeta): Metadata {
  const url = `${SITE_URL}${meta.path}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: "HustleCheck",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export const HOMEPAGE_META: PageMeta = {
  title: "HustleCheck — Business Model Simulator & Stress-Test Tool",
  description:
    "HustleCheck stress-tests your business model in 60 seconds. Input your assumptions, get a real-world dashboard: cashflow, unit economics, risk score, and a recommended tool stack. Free, no signup required.",
  path: "/",
};

export const SIMULATOR_HUB_META: PageMeta = {
  title: "Pro Business Simulators — 24-Month Financial Forecasting | HustleCheck",
  description:
    "Five professional business model simulators: SaaS, agency, e-commerce, info products, and newsletter. Model cashflow, unit economics, and growth over 24 months. Free to use.",
  path: "/simulators",
};
