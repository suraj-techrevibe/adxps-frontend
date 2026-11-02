import { Metadata } from "next";
import { FormLayout } from "@/components/layout/form-layout";
import { KirtanSaanjhContent } from "@/components/kirtan-saanjh/kirtan-saanjh-content";

export const metadata: Metadata = {
  title: "Section Content - Kirtan Saanjh",
};

export default function KirtanSaanjhContentPage() {
  return (
    <FormLayout
      title="Section Content"
      subtitle="Manage all text, images, and data displayed on the Kirtan Saanjh public page."
      fallbackRoute="/kirtan-saanjh/content"
    >
      <KirtanSaanjhContent />
    </FormLayout>
  );
}
