"use client";

import { Button } from "@/components/ui/button";
import { hasProAccess, openCheckout } from "@/lib/billing/lemon";

interface ProGateProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function ProGate({ children, fallback }: ProGateProps) {
  const isPro = hasProAccess();

  if (isPro) {
    return <>{children}</>;
  }

  if (fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
      <p className="text-slate-600">
        Unlock Pro to access scenario comparison and exports.
      </p>
      <Button onClick={openCheckout} className="mt-4">
        Unlock Pro — $29 one-time
      </Button>
    </div>
  );
}
