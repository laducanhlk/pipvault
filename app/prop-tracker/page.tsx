import type { Metadata } from "next";
import PropTrackerView from "@/components/PropTrackerView";
import AdSlot from "@/components/AdSlot";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Prop Firm Challenge & Drawdown Limit Tracker (FTMO / Funded)",
  description:
    "Track live FTMO and prop firm evaluation progress, daily loss remaining buffer, static vs trailing drawdown floors, and Telegram drawdown risk alerts.",
  alternates: { canonical: "/prop-tracker" },
};

export default function PropTrackerPage() {
  return (
    <>
      <PageHeader
        title="Prop Firm Drawdown Tracker"
        titleVi="Theo Dõi Quỹ Prop Firm & Giới Hạn Drawdown"
        subtitle="Monitor your live evaluation target, daily loss buffer, and static or trailing drawdown floor so you never breach a challenge by accident."
        subtitleVi="Giám sát mục tiêu lợi nhuận, hạn mức lỗ ngày và ngưỡng Static/Trailing Drawdown để không bao giờ cháy quỹ đáng tiếc."
      />
      <PropTrackerView />
      <AdSlot slot="1000000005" />
    </>
  );
}
