"use client";

import Link from "next/link";
import { EllipsisIcon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import {
  Testimonial,
  TestimonialStatusEnum,
} from "@workspace/types/testimonial";
import { useChangeTestimonialStatusMutation } from "@/store/api/testimonial-api";

interface TestimonialRowActionsProps {
  row: Row<Testimonial>;
}

export function TestimonialTableRowActions({
  row,
}: TestimonialRowActionsProps) {
  const [changeTestimonialStatus] = useChangeTestimonialStatusMutation();

  async function handleChangeTestimonialStatus(status: TestimonialStatusEnum) {
    try {
      await changeTestimonialStatus({
        id: row.original.id,
        body: {
          status,
        },
      }).unwrap();
    } catch {
      let errorMessage = "Failed to change status";

      if (status === TestimonialStatusEnum.PUBLISHED) {
        errorMessage = "Failed to publish testimonial";
      } else if (status === TestimonialStatusEnum.ARCHIVED) {
        errorMessage = "Failed to archive testimonial";
      }

      toast.error(errorMessage);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
        >
          <EllipsisIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        <Link href={`/testimonials/${row.original.id}/edit`} prefetch={false}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>

        {row.original.status === TestimonialStatusEnum.PUBLISHED ? (
          <DropdownMenuItem
            onClick={() =>
              handleChangeTestimonialStatus(TestimonialStatusEnum.ARCHIVED)
            }
          >
            Archive
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            onClick={() =>
              handleChangeTestimonialStatus(TestimonialStatusEnum.PUBLISHED)
            }
          >
            Publish
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
