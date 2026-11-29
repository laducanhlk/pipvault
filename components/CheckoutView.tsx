"use client";

import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui";
import { CheckoutContent } from "@/components/CheckoutModal";
import type { BillingCycle, PlanTier } from "@/components/AuthProvider";

export default function CheckoutView() {
  const params = useSearchParams();
  const planId: PlanTier = params.get("plan") === "premium" ? "premium" : "pro";
  const cycle: BillingCycle = params.get("cycle") === "monthly" ? "monthly" : "annual";

  return (
    <Card className="mx-auto max-w-2xl">
      <CheckoutContent planId={planId} cycle={cycle} />
    </Card>
  );
}
