import type { Metadata } from "next";
import PricingView from "@/components/PricingView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing – Standard, Pro & Premium Trading Plans",
  description:
    "Compare PipVault Standard (Free), Pro ($14.99/mo), and Premium ($29/mo) risk management tiers. Save 20% with annual billing. Pay via Card/PayPal or Vietnam VietQR.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Plans & Pricing"
        titleVi="Gói Thành Viên & Bảng Giá"
        subtitle="Upgrade from Standard to Pro or Premium for an ad-free terminal, multi-target TP splits, CSV exports, and prop firm drawdown guardrails."
        subtitleVi="Mọi công cụ cơ bản đều miễn phí 100%. Nâng cấp lên Pro hoặc Premium để bỏ quảng cáo, đồng bộ Cloud và nhận cảnh báo rủi ro Telegram."
      />
      <PricingView />
    </>
  );
}
