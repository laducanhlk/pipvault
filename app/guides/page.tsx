import type { Metadata } from "next";
import GuidesHubView from "@/components/GuidesHubView";

export const metadata: Metadata = {
  title: "Trading Guides: Risk Management, Lot Sizing & Prop Firms",
  description:
    "In-depth, math-based trading guides on the 1% risk rule, gold (XAUUSD) lot sizing, prop firm drawdown limits and risk-to-reward vs win rate.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return <GuidesHubView />;
}
