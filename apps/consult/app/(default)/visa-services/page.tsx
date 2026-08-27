import { ConsultationInclusionsSection } from "@/components/visa-services/consultation-inclusions-section";
import { SkilledMigrationSection } from "@/components/visa-services/skilled-migration-section";
import { VisaCtaSection } from "@/components/visa-services/visa-cta-section";
import { VisaPathwaySection } from "@/components/visa-services/visa-pathway-section";
import { VisaServicesHero } from "@/components/visa-services/visa-services-hero";

export default function VisaServicesPage() {
  return (
    <main className="w-full bg-[#fff7e9]">
      <VisaServicesHero />

      <SkilledMigrationSection />

      <VisaPathwaySection />

      <ConsultationInclusionsSection />

      <VisaCtaSection />
    </main>
  );
}