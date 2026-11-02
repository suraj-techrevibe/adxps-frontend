"use client";

import React from "react";
import { StarIcon } from "lucide-react";
import { createColumnHelper, Row } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { TestimonialTableRowActions } from "@/components/testimonial/testimonial-table-row-actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/sonner";

import { cn } from "@workspace/ui/lib/utils";
import { Testimonial, TestimonialStatusEnum } from "@workspace/types/testimonial";
import { testimonialStatuses } from "@/constants/testimonial/testimonial-statuses";
import { testimonialColumnHeaderMaps } from "@/constants/testimonial/testimonial-column-headers";
import { useChangeTestimonialStatusMutation } from "@/store/api/testimonial-api";

const columnHelper = createColumnHelper<Testimonial>();

export const testimonialTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={testimonialColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const { pageIndex, pageSize } = info.table.getState().pagination;
      const rowIndex = pageIndex * pageSize + info.row.index + 1;

      return (
        <div className="max-w-14">{rowIndex.toString().padStart(2, "0")}</div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("quote", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={testimonialColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <p className="text-wrap line-clamp-3">{info.getValue()}</p>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("rating", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={testimonialColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex items-center gap-0.5 w-auto sm:w-40">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon
              key={index}
              fill={index < info.getValue() ? "#2a2662" : "none"}
              className="size-4"
            />
          ))}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("siteScopes", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={testimonialColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex gap-1 flex-wrap">
          {info.getValue<string[]>().map((site) => {
            return (
              <Badge key={site} variant="outline">
                {site}
              </Badge>
            );
          })}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("order", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={testimonialColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="w-auto sm:w-28">
          <p>{info.getValue()}</p>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={testimonialColumnHeaderMaps}
      />
    ),
    cell: (info) => <TestimonialStatusCell row={info.row} />,
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <TestimonialTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];

const testimonialStatusTransitions: Partial<Record<TestimonialStatusEnum, TestimonialStatusEnum[]>> = {
  [TestimonialStatusEnum.PUBLISHED]: [TestimonialStatusEnum.ARCHIVED],
  [TestimonialStatusEnum.ARCHIVED]: [TestimonialStatusEnum.PUBLISHED],
};

function TestimonialStatusCell({ row }: { row: Row<Testimonial> }) {
  const [changeStatus, { isLoading }] = useChangeTestimonialStatusMutation();

  const currentStatus = row.original.status;
  const statusOption = testimonialStatuses.find((s) => s.value === currentStatus);
  const allowedTransitions = testimonialStatusTransitions[currentStatus] ?? [];

  async function handleStatusChange(status: TestimonialStatusEnum) {
    try {
      await changeStatus({ id: row.original.id, body: { status } }).unwrap();
      toast.success("Testimonial status updated");
    } catch {
      toast.error("Failed to update testimonial status");
    }
  }

  if (allowedTransitions.length === 0) {
    return (
      <Badge variant="outline" className={cn(statusOption?.className)}>
        {statusOption?.label ?? "-"}
      </Badge>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={isLoading}>
        <span>
          <Badge
            variant="outline"
            className={cn(statusOption?.className, "cursor-pointer")}
          >
            {isLoading ? <Spinner className="size-3" /> : statusOption?.label}
          </Badge>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        {allowedTransitions.map((status) => {
          const option = testimonialStatuses.find((s) => s.value === status);
          return (
            <DropdownMenuItem key={status} onClick={() => handleStatusChange(status)}>
              {option?.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
