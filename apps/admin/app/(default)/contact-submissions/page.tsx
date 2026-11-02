import React from "react";
import { Metadata } from "next";

import { ListLayout } from "@/components/layout/list-layout";
import { ContactSubmissionTable } from "@/components/contact-submission/contact-submission-table";

export const metadata: Metadata = {
  title: "Contact Submissions - Admin Panel",
};

export default function ContactSubmissionListPage() {
  return (
    <ListLayout
      title="Contact Submissions"
      subtitle="Here's a list of all the contact form submissions."
    >
      <ContactSubmissionTable />
    </ListLayout>
  );
}
