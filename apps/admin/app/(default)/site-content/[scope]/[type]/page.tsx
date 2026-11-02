import { Metadata } from "next";
import { notFound } from "next/navigation";
import { FormLayout } from "@/components/layout/form-layout";
import { SiteContentEditor } from "@/components/site-content/site-content-editor";
import { ContentScopeEnum, SiteContentTypeEnum } from "@workspace/types/site-content";
import { scopeLabel, typeLabel } from "@/components/site-content/site-content-utils";

export const metadata: Metadata = { title: "Edit Site Content - ADXPS" };

export default async function SiteContentEditPage({ params }: { params: Promise<{ scope: string; type: string }> }) {
  const { scope, type } = await params;
  if (!Object.values(ContentScopeEnum).includes(scope as ContentScopeEnum) || !Object.values(SiteContentTypeEnum).includes(type as SiteContentTypeEnum)) notFound();

  return (
    <FormLayout title={`Edit ${typeLabel(type as SiteContentTypeEnum)}`} subtitle={`Update the document shown on ${scopeLabel(scope as ContentScopeEnum)}.`} fallbackRoute="/site-content">
      <SiteContentEditor scope={scope as ContentScopeEnum} type={type as SiteContentTypeEnum} />
    </FormLayout>
  );
}
