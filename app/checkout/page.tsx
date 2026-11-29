import type { Metadata } from "next";
import { Suspense } from "react";
import CheckoutView from "@/components/CheckoutView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Checkout – Upgrade to PipVault Pro or Premium",
  description:
    "Complete your PipVault Pro or Premium upgrade via Vietnam Techcombank VietQR, international card/PayPal, or Wise/SWIFT bank transfer.",
  alternates: { canonical: "/checkout" },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        title="Checkout"
        titleVi="Thanh Toán Nâng Cấp"
        subtitle="Pay in VND via instant Techcombank VietQR, or internationally via Card, PayPal, or Wise / SWIFT wire."
        subtitleVi="Thanh toán VNĐ tức thì bằng mã VietQR Techcombank, hoặc thanh toán quốc tế qua Thẻ Visa/Mastercard & PayPal."
      />
      <Suspense fallback={<div className="py-10 text-center text-xs text-[var(--text-muted)]">Loading checkout...</div>}>
        <CheckoutView />
      </Suspense>
    </>
  );
}
