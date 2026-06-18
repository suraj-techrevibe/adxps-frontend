import React from "react";
import { Metadata } from "next";

import { ViewLayout } from "@/components/layout/view-layout";
import { ContactSubmissionView } from "@/components/contact-submission/contact-submission-view";

export const metadata: Metadata = {
  title: "Contact Submission Detail - Admin Panel",
};

export default async function ContactSubmissionDetailPage({
  params,
}: {
  params: Promise<{ contactSubmissionId: string }>;
}) {
  const { contactSubmissionId } = await params;

  return (
    <ViewLayout
      title="Contact Submission Detail"
      subtitle="View full details of the contact form submission."
      fallbackRoute="/contact-submissions"
    >
      <ContactSubmissionView contactSubmissionId={contactSubmissionId} />
    </ViewLayout>
  );
}
