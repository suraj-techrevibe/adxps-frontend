import VisaRefusedHero from "@/components/visa-refusal/visa-refused-hero";
import { ArtReviewCasesSection } from "@/components/visa-refusal/art-review-cases-section";
import { VisaCategoriesSection } from "@/components/visa-refusal/visa-categories-section";
import { OurProcessSection } from "@/components/visa-refusal/our-process-section";
import UrgentReviewForm from "@/components/visa-refusal/urgent-review-form";
import { ImportantBanner } from "@/components/visa-refusal/important-banner";
import { CtaSection } from "@/components/shared/cta-section";

export const metadata = {
  title: "Visa Refusal & Cancellation - AD Consult",
  description:
    "Expert assistance for visa refusals, cancellations, ART reviews and judicial review options in Australia.",
};

export default function VisaRefusalPage() {
  return (
    <div className="w-full">
      <VisaRefusedHero />

      <ArtReviewCasesSection />

      <VisaCategoriesSection />

      <OurProcessSection />

      <UrgentReviewForm />

      <ImportantBanner />

      <CtaSection
        heading="Received a visa refusal or cancellation?"
        description="Speak with our team about your review options and the next steps available for your case."
        buttonText="Book a Consultation"
      />
    </div>
  );
}