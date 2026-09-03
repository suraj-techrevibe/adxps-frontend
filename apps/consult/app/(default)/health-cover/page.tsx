import type { Metadata } from "next";

import InsuranceHero from "@/components/insurance/insurance-hero";
import InsuranceInclusions from "@/components/insurance/insurance-inclusions";
import InsuranceOverview from "@/components/insurance/insurance-overview";
import InsuranceQuoteCta from "@/components/insurance/insurance-quote-cta";
import InsuranceTravel from "@/components/insurance/insurance-travel";

export const metadata: Metadata = {
  title: "Insurance - AD Consult",
  description:
    "Health insurance support and guidance for students and visa applicants.",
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