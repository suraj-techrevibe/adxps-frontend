import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { TestimonialEditForm } from "@/components/testimonial/testimonial-edit-form";

export const metadata: Metadata = {
  title: "Edit Testimonial - Admin Panel",
};

export default function TestimonialEditPage() {
  return (
    <FormLayout
      title="Edit Testimonial"
      subtitle="Modify existing details to update testimonial"
      fallbackRoute="/testimonials"
    >
      <TestimonialEditForm />
    </FormLayout>
  );
}
