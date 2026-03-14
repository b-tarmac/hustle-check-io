"use client";

import Link from "next/link";
import { track } from "@/lib/analytics/track";

interface ProUpgradePromptProps {
  vertical?: string;
}

export function ProUpgradePrompt({ vertical }: ProUpgradePromptProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-600">
        Want to compare scenarios and export this report?
      </p>
      <Link
        href="/simulators#pro"
        onClick={() => track("pro_upgrade_clicked", { model: vertical ?? "unknown", source: "results_prompt" })}
        className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        Unlock Pro — $29 one-time →
      </Link>
    </div>
  );
}
