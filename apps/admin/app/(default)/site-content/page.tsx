import { Metadata } from "next";
import { ListLayout } from "@/components/layout/list-layout";
import { SiteContentManager } from "@/components/site-content/site-content-manager";
import { FaqManager } from "@/components/site-content/faq-manager";

export const metadata: Metadata = {
  title: "Site Content & Chatbot Icon - ADXPS",
};

export default function SiteContentPage() {
  return (
    <ListLayout
      title="Site Content"
      subtitle="Manage legal documents across public sites and the shared chatbot launcher image."
    >
      <SiteContentManager />
      <FaqManager />
    </ListLayout>
  );
}
