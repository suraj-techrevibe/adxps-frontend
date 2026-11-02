import FinancePlanningSection from "@/components/finance-planning/finance-planning-hero";
import CostComparisonSection from "@/components/finance-planning/cost-comparison-section";
import FinancialJourneySection from "@/components/finance-planning/financial-journey-section";
import ExpertGuidanceSection from "@/components/finance-planning/expert-guidance-section";
import ContactFormSection from "@/components/finance-planning/contact-form-section";
import { CtaSection } from "@/components/shared/cta-section";

export const metadata = {
  title: "Finance Planning - AD Consult",
  description:
    "We help you plan your finances for studying abroad. Get expert guidance on tuition, living costs, and visa financial requirements.",
};

export default function FinancePlanningPage() {
  return (
    <div className="w-full">
      <FinancePlanningSection />
      <CostComparisonSection />
      <FinancialJourneySection />
      <ExpertGuidanceSection />
      <ContactFormSection />
      <CtaSection
        heading="Need help planning your finances?"
        description="Book a consultation and we'll create a personalized budget plan."
        buttonText="Book Consultation"
      />
    </div>
  );
}
