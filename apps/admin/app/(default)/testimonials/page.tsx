import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PlusIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { ListLayout } from "@/components/layout/list-layout";
import { TestimonialTable } from "@/components/testimonial/testimonial-table";

export const metadata: Metadata = {
  title: "Testimonials - Admin Panel",
};

export default function TestimonialListPage() {
  return (
    <ListLayout
      title="Testimonial"
      subtitle="Here's a list of all the testimonials."
      actionBar={
        <Link prefetch={false} href="/testimonials/create">
          <Button variant="outline" size="default" className="cursor-pointer">
            <PlusIcon className="size-4" />
            Create
          </Button>
        </Link>
      }
    >
      <TestimonialTable />
    </ListLayout>
  );
}
