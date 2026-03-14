"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { VERTICALS } from "@/lib/content/models";
import { track } from "@/lib/analytics/track";

export function ModelSelector() {
  return (
    <section id="models" className="mx-auto max-w-7xl px-4 py-20">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
        What are you building?
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VERTICALS.map((v) => (
          <Link
            key={v.slug}
            href={`/quiz/${v.slug}`}
            onClick={() => track("model_selected", { model: v.slug, source: "homepage" })}
          >
            <Card className="h-full transition-all hover:border-indigo-300 hover:shadow-md">
              <CardContent className="p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {v.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  {v.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{v.subtitle}</p>
                <p className="mt-4 text-sm font-medium text-indigo-600">
                  {v.hoverCta}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-center">
        <Link
          href="/#models"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          Not sure what to build? → Help me choose
        </Link>
      </p>
    </section>
  );
}
