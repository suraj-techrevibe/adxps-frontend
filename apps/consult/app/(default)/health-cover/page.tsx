import type { Metadata } from "next";

import { siteConfig } from "@/constants/site-config";
import InsuranceHero from "@/components/insurance/insurance-hero";
import InsuranceInclusions from "@/components/insurance/insurance-inclusions";
import InsuranceOverview from "@/components/insurance/insurance-overview";
import InsuranceQuoteCta from "@/components/insurance/insurance-quote-cta";
import InsuranceTravel from "@/components/insurance/insurance-travel";

const title = "Overseas Visitor Health Cover Australia | AD Consult";
const description =
  "Health insurance support and guidance for students and visa applicants.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "health insurance overseas visitors",
    "overseas health cover Australia",
  ],
  openGraph: {
    ...siteConfig.openGraph,
    title,
    description,
  },
  twitter: {
    ...siteConfig.twitter,
    title,
    description,
  },
};

export default function HealthCoverPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <InsuranceHero />
      <InsuranceOverview />
      <InsuranceInclusions />
      <InsuranceTravel />
      <InsuranceQuoteCta />
    </main>
  );
}