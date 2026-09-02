import HeroSection from "@/components/education/education-hero";
import { WhyAustralia } from "@/components/education/education-services";
import { HowWeHelpStudents } from "@/components/education/how-we-help-students";
import { TuitionByQualification } from "@/components/education/tuition-by-qualification";
import { RplCalloutBanner } from "@/components/education/rpl-callout-banner";
import { CtaSection } from "@/components/shared/cta-section";

export const metadata = {
  title: "Education Services - AD Consult",
  description:
    "Explore our comprehensive education services including college admissions, education counselling, migration counselling, professional year programs, and PTE/NAATI preparation.",
};

export default function EducationPage() {
  return (
    <div className="w-full">
      <HeroSection backgroundImageSrc="/images/education-hero.png" />
      <WhyAustralia />
      <HowWeHelpStudents />
      <TuitionByQualification />
      <RplCalloutBanner />
      <CtaSection
        heading="Ready to start your education journey?"
        description="Book a consultation and we'll help you find the right course and institution."
        buttonText="Book Consultation"
      />
    </div>
  );
}
