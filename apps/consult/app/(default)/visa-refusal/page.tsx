import VisaRefusedHero from "@/components/visa-refusal/visa-refused-hero";
import { ArtReviewCasesSection } from "@/components/visa-refusal/art-review-cases-section";
import { VisaCategoriesSection } from "@/components/visa-refusal/visa-categories-section";
import { OurProcessSection } from "@/components/visa-refusal/our-process-section";
import UrgentReviewForm from "@/components/visa-refusal/urgent-review-form";
import ImportantBanner from "@/components/visa-refusal/important-banner";
import { CtaSection } from "@/components/shared/cta-section";

export const metadata = {
  title: "Visa Refusal - AD Consult",
  description:
    "If your visa was refused, you may be able to apply for a merits review at the Administrative Review Tribunal. Strict time limits apply.",
};

export default function VisaRefusalPage() {
  return (
    <div className="w-full">
      <VisaRefusedHero backgroundImageSrc="/images/visa-refused-hero-bg.png" />
      <ArtReviewCasesSection />
      <VisaCategoriesSection />
      <OurProcessSection />
      <UrgentReviewForm />
      <ImportantBanner />
      <CtaSection
        heading="Need help with your visa refusal?"
        description="Book an urgent consultation and we'll review your options."
        buttonText="Book Urgent Review"
      />
    </div>
  );
}
