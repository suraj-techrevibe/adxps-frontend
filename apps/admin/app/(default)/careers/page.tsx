import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { PlusIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { ListLayout } from "@/components/layout/list-layout";
import { CareerTable } from "@/components/career/career-table";

export const metadata: Metadata = {
  title: "Career Openings - Admin Panel",
};

export default function CareerListPage() {
  return (
    <ListLayout
      title="Career Openings"
      subtitle="Here's a list of all career openings"
      actionBar={
        <Link prefetch={false} href="/careers/create">
          <Button variant="outline" size="default" className="cursor-pointer">
            <PlusIcon className="size-4" />
            Create
          </Button>
        </Link>
      }
    >
      <CareerTable />
    </ListLayout>
  );
}
