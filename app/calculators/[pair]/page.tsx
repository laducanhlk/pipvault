import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PairCalculatorView from "@/components/PairCalculatorView";
import { getPairCalculator, PAIR_CALCULATORS } from "@/content/calculators";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ pair: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PAIR_CALCULATORS.map((p) => ({ pair: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const spec = getPairCalculator((await params).pair);
  if (!spec) return {};
  return {
    title: spec.metaTitle,
    description: spec.metaDescription,
    alternates: { canonical: `/calculators/${spec.slug}` },
    openGraph: {
      type: "website",
      title: spec.metaTitle,
      description: spec.metaDescription,
      url: `${SITE_URL}/calculators/${spec.slug}`,
    },
  };
}

export default async function PairCalculatorPage({ params }: Props) {
  const spec = getPairCalculator((await params).pair);
  if (!spec) notFound();

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: spec.title,
    url: `${SITE_URL}/calculators/${spec.slug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: spec.metaDescription,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: spec.title, item: `${SITE_URL}/calculators/${spec.slug}` },
    ],
  };

  return (
    <>
      <PairCalculatorView spec={spec} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </>
  );
}
