import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getVertical } from "@/lib/content/models";
import type { VerticalSlug } from "@/lib/content/models";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import Script from "next/script";
import { QuizFlow } from "@/components/quiz/quiz-flow";

const SITE_URL = "https://hustlecheck.io";

interface QuizPageProps {
  params: Promise<{ vertical: string }>;
}

export async function generateMetadata({ params }: QuizPageProps) {
  const { vertical } = await params;
  const config = getVertical(vertical as VerticalSlug);
  if (!config) return {};
  return buildMetadata({
    title: config.quizTitle,
    description: config.quizMetaDescription,
    path: `/quiz/${vertical}`,
  });
}

export default async function QuizPage({ params }: QuizPageProps) {
  const { vertical } = await params;
  const config = getVertical(vertical as VerticalSlug);
  if (!config) notFound();

  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: `${config.name} Simulator`, url: `${SITE_URL}/quiz/${vertical}` },
  ]);

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Suspense fallback={<div className="mx-auto max-w-2xl px-4 py-16">Loading quiz...</div>}>
        <QuizFlow config={config} />
      </Suspense>
    </>
  );
}
