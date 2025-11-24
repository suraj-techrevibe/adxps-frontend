import React from "react";
import { Metadata } from "next";

import { FormLayout } from "@/components/layout/form-layout";
import { TestimonialCreateForm } from "@/components/testimonial/testimonial-create-form";

export const metadata: Metadata = {
  title: "Create Testimonial - Admin Panel",
};

export default function TestimonialCreatePage() {
  return (
    <FormLayout
      title="Create Testimonial"
      subtitle="Fill details to create a new testimonial"
      fallbackRoute="/testimonials"
    >
      <TestimonialCreateForm />
    </FormLayout>
  );
}
