import type { Metadata } from "next";
import GuidesHubView from "@/components/GuidesHubView";
import { ARTICLES } from "@/content/articles";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trading Guides & Blog: Risk Management, Gold Lots, Sessions & Prop Firms",
  description:
    "In-depth, math-based trading guides on the 1% risk rule, gold (XAUUSD) lot sizing, trading sessions, compounding, trade journaling, spread costs, psychology, and prop firm drawdown limits.",
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    title: "PipVault Research & Trading Guides",
    description:
      "Quantitative trading guides on risk management, XAU/USD lot sizing, sessions, compounding, journaling, and prop firm drawdown.",
  },
};

export default function GuidesPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "PipVault Research & Trading Guides",
    description: metadata.description,
    url: `${SITE_URL}/guides`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ARTICLES.map((a, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/guides/${a.slug}`,
        name: a.title,
      })),
    },
  };

  return (
    <>
      <GuidesHubView />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
    </>
  );
}
