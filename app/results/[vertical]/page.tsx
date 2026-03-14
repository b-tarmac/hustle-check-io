import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getVertical } from "@/lib/content/models";
import type { VerticalSlug } from "@/lib/content/models";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import Script from "next/script";
import { ResultsClient } from "@/components/results/results-client";

const SITE_URL = "https://hustlecheck.io";

interface ResultsPageProps {
  params: Promise<{ vertical: string }>;
}

export async function generateMetadata({ params }: ResultsPageProps) {
  const { vertical } = await params;
  const config = getVertical(vertical as VerticalSlug);
  if (!config) return {};
  return buildMetadata({
    title: config.resultsTitle,
    description: config.resultsMetaDescription,
    path: `/results/${vertical}`,
  });
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { vertical } = await params;
  const config = getVertical(vertical as VerticalSlug);
  if (!config) notFound();

  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: `${config.name} Quiz`, url: `${SITE_URL}/quiz/${vertical}` },
    { name: "Results", url: `${SITE_URL}/results/${vertical}` },
  ]);

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-16">Loading results...</div>
        }
      >
        <ResultsClient vertical={vertical as VerticalSlug} />
      </Suspense>
    </>
  );
}
