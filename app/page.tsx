import type { Metadata } from "next";
import PositionSizeCalculator from "@/components/PositionSizeCalculator";
import PopularPairLinks from "@/components/PopularPairLinks";
import PositionSizeGuide, { positionSizeFaq, positionSizeFaqVi } from "@/content/PositionSizeGuide";
import AdSlot from "@/components/AdSlot";
import Faq from "@/components/Faq";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "Position Size & Lot Size Calculator for Forex & Gold | PipVault" },
  description:
    "Free position size calculator for forex, gold (XAUUSD) and BTC. Get exact standard, mini and micro lot sizes from your balance, risk % and stop loss — instantly, with no data stored.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <PageHeader
        title="Position Size & Lot Calculator"
        titleVi="Công Cụ Tính Khối Lượng & Lot Size"
        subtitle="Size every trade to your exact risk. Results update instantly as you type — all calculations run in your browser."
        subtitleVi="Tính chính xác khối lượng lệnh theo mức rủi ro của bạn. Cập nhật tức thì — 100% tính toán ngay trên trình duyệt."
      />
      <PositionSizeCalculator />
      <PopularPairLinks />
      <AdSlot slot="1000000001" />
      <div className="mx-auto max-w-3xl">
        <PositionSizeGuide />
        <Faq items={positionSizeFaq} itemsVi={positionSizeFaqVi} />
      </div>
    </>
  );
}
