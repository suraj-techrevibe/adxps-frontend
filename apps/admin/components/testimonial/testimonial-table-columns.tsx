"use client";

import { StarIcon } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { TestimonialTableRowActions } from "@/components/testimonial/testimonial-table-row-actions";

import { cn } from "@workspace/ui/lib/utils";
import { Testimonial } from "@workspace/types/testimonial";
import { travelFlightDealStatuses } from "@/constants/travel/travel-flight-deal-statuses";
import { testimonialColumnHeaderrMaps } from "@/constants/testimonial/testimonial-column-headers";

const columnHelper = createColumnHelper<Testimonial>();

export const testimonialTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={testimonialColumnHeaderrMaps}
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
        columnHeaderMaps={testimonialColumnHeaderrMaps}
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
        columnHeaderMaps={testimonialColumnHeaderrMaps}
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
        columnHeaderMaps={testimonialColumnHeaderrMaps}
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
        columnHeaderMaps={testimonialColumnHeaderrMaps}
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
        columnHeaderMaps={testimonialColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      const status = travelFlightDealStatuses.find(
        (deal) => deal.value === info.getValue<string>()
      );

      return (
        <div className="w-auto sm:w-28">
          <Badge variant="outline" className={cn(status?.className)}>
            {status?.label ?? "-"}
          </Badge>
        </div>
      );
    },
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
