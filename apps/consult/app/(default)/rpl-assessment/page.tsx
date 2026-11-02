import RplAssessmentHero from "@/components/rpl-assessment/rpl-assessment-hero";
import { SimpleStepsSection } from "@/components/rpl-assessment/simple-steps-section";
import { HowRplWorksSection } from "@/components/rpl-assessment/how-rpl-works-section";
import { RplPathwaysSection } from "@/components/rpl-assessment/rpl-pathways-section";
import { VisaProcessStepsSection } from "@/components/rpl-assessment/visa-process-steps-section";
import { WhyItMattersBanner } from "@/components/rpl-assessment/why-it-matters-banner";
import { CtaSection } from "@/components/shared/cta-section";

export const metadata = {
  title: "RPL Assessment - AD Consult",
  description:
    "Recognition of Prior Learning assessment services. Get a nationally recognised qualification based on your work experience.",
};

export default function RplAssessmentPage() {
  return (
    <div className="w-full">
      <RplAssessmentHero backgroundImageSrc="/images/education-hero.png" />

      <SimpleStepsSection promoImageSrc="/images/rpl-assessment-photo.png" />

      <HowRplWorksSection />

      <RplPathwaysSection />

      <VisaProcessStepsSection />

      <WhyItMattersBanner />

      <CtaSection
        heading="Ready to get recognized for your skills?"
        description="Book a consultation and we'll assess your eligibility for RPL."
        buttonText="Book RPL Assessment"
      />
    </div>
  );
}