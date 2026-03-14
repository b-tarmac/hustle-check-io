"use client";

import { Card, CardContent } from "@/components/ui/card";
import { BRAND } from "@/lib/content/brand";
import { track } from "@/lib/analytics/track";

interface ToolkitBlockProps {
  bottleneck: string;
  vertical: string;
}

export function ToolkitBlock({ bottleneck, vertical }: ToolkitBlockProps) {
  const handleToolClick = (toolName: string, tag: string) => {
    track("toolkit_link_clicked", {
      toolName,
      toolTag: tag,
      model: vertical,
      bottleneck,
      utmCampaign: "results",
    });
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-slate-900">
        Your recommended stack
      </h3>
      <p className="mt-2 text-slate-600">
        Based on your simulation, your primary bottleneck is{" "}
        <strong>{bottleneck}</strong>. These tools address it directly.
      </p>
      <p className="mt-4 text-sm text-slate-500">{BRAND.affiliateDisclosure}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-xs font-medium text-indigo-600">Essential</p>
            <p className="mt-2 font-semibold">Tool placeholder</p>
            <p className="mt-2 text-sm text-slate-600">
              Addresses your {bottleneck} bottleneck.
            </p>
            <a
              href="#"
              onClick={() => handleToolClick("Tool placeholder", "Essential")}
              className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Start free →
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
