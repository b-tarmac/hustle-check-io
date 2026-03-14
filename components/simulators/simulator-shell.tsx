"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProGate } from "@/components/billing/pro-gate";

interface SimulatorShellProps {
  vertical: string;
  inputPanel: React.ReactNode;
  kpiCards: React.ReactNode;
  chartTabs: { id: string; label: string; content: React.ReactNode }[];
}

export function SimulatorShell({
  vertical,
  inputPanel,
  kpiCards,
  chartTabs,
}: SimulatorShellProps) {
  const [scenario, setScenario] = useState<"base" | "best" | "worst">("base");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-6">{inputPanel}</aside>
        <main className="space-y-8">
          <ProGate
            fallback={
              <div className="rounded border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
                Scenario mode: Base case only. Unlock Pro for best/worst case.
              </div>
            }
          >
            <div className="flex gap-2">
              {(["base", "best", "worst"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setScenario(s)}
                  className={`rounded px-4 py-2 text-sm font-medium ${
                    scenario === s
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {s === "base" ? "Base Case" : s === "best" ? "Best Case" : "Worst Case"}
                </button>
              ))}
            </div>
          </ProGate>
          <div>{kpiCards}</div>
          <Tabs defaultValue={chartTabs[0]?.id}>
            <TabsList>
              {chartTabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {chartTabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id}>
                {tab.content}
              </TabsContent>
            ))}
          </Tabs>
        </main>
      </div>
    </div>
  );
}
