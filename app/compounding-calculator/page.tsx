import type { Metadata } from "next";
import CompoundingCalculator from "@/components/CompoundingCalculator";
import CompoundingGuide, { compoundingFaq, compoundingFaqVi } from "@/content/CompoundingGuide";
import AdSlot from "@/components/AdSlot";
import Faq from "@/components/Faq";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Trading Compounding Calculator with Profit Withdrawals",
  description:
    "Project trading account growth with daily, weekly or monthly compounding. Model partial profit withdrawals, view an interactive growth chart and a full period-by-period breakdown.",
  alternates: { canonical: "/compounding-calculator" },
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Compounding Calculator"
        titleVi="Công Cụ Tính Lãi Kép (Compounding)"
        subtitle="Visualize how consistent gains compound over time — and how withdrawing profits affects your growth curve."
        subtitleVi="Mô phỏng tăng trưởng tài khoản theo ngày, tuần hoặc tháng và tác động của việc rút một phần lợi nhuận định kỳ."
      />
      <CompoundingCalculator />
      <AdSlot slot="1000000002" />
      <div className="mx-auto max-w-3xl">
        <CompoundingGuide />
        <Faq items={compoundingFaq} itemsVi={compoundingFaqVi} />
      </div>
    </>
  );
}
