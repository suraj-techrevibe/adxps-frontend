"use client";

import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import { TravelFlightDeal } from "@/types/travel";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { TravelFlightDealRowActions } from "@/components/travel/travel-flight-deal-row-actions";
import { format } from "date-fns";

const columnHelper = createColumnHelper<TravelFlightDeal>();

export const travelFlightDealColumns: ColumnDef<TravelFlightDeal, any>[] = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="S.N" />
    ),
    cell: (info) => (
      <div className="w-[80px]">
        {(info.row.index + 1).toString().padStart(2, "0")}
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("departureLocation", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Departure Location" />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("destinationLocation", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        title="Destination Location"
      />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("travelType", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Travel Type" />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("ticketCategory", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Ticket Category" />
    ),
    cell: (info) => {
      return <span className="truncate font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("price", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Price" />
    ),
    cell: (info) => {
      return <span className="font-medium">${info.getValue()}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("status", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Status" />
    ),
    cell: (info) => {
      return <span className="font-medium">{info.getValue()}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("order", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Order" />
    ),
    cell: (info) => {
      return <span className="font-medium">{info.getValue()}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("validFrom", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Valid From" />
    ),
    cell: (info) => {
      return (
        <span className="font-medium">
          {format(info.getValue(), "dd MMM, yyyy")}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("validUntil", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Valid From" />
    ),
    cell: (info) => {
      return (
        <span className="font-medium">
          {format(info.getValue(), "dd MMM, yyyy")}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <TravelFlightDealRowActions rowId={info.row.getValue("id")} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
