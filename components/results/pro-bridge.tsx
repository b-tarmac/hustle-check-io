"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { track } from "@/lib/analytics/track";

interface ProBridgeProps {
  vertical: string;
}

export function ProBridge({ vertical }: ProBridgeProps) {
  return (
    <Card className="border-indigo-200 bg-indigo-50/50">
      <CardContent className="p-8">
        <p className="text-xs font-medium uppercase tracking-wider text-indigo-600">
          NEXT STEP
        </p>
        <h3 className="mt-2 text-xl font-semibold text-slate-900">
          Project your path to success
        </h3>
        <p className="mt-4 text-slate-600">
          Run a full 24-month scenario model with adjustable variables. Find your
          break-even date, identify your biggest lever, and compare best / base /
          worst case scenarios.
        </p>
        <Button asChild className="mt-6">
          <Link
            href={`/simulators/${vertical}`}
            onClick={() => track("pro_simulator_launched", { model: vertical, source: "results_bridge" })}
          >
            Launch Pro Simulator
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
