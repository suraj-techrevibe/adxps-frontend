"use client";

import { format } from "date-fns";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { TravelFlightDealTableRowActions } from "@/components/travel/travel-flight-deal-table-row-actions";

import { TravelFlightDeal } from "@workspace/types/travel";
import { formatString } from "@workspace/utils/format-string";
import { travelFlightDealColumnHeaderrMaps } from "@/constants/travel/travel-flight-deal-column-headers";

const columnHelper = createColumnHelper<TravelFlightDeal>();

export const travelFlightDealTableColumns: ColumnDef<TravelFlightDeal, any>[] =
  [
    columnHelper.accessor("id", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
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

    columnHelper.accessor("airlines", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span className="truncate ">{info.getValue()}</span>;
      },
      enableSorting: false,
      enableHiding: false,
    }),

    columnHelper.accessor("departureLocation", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span className="truncate ">{info.getValue()}</span>;
      },
      enableSorting: false,
      enableHiding: false,
    }),

    columnHelper.accessor("destinationLocation", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span className="truncate">{info.getValue()}</span>;
      },
      enableSorting: false,
      enableHiding: false,
    }),

    columnHelper.accessor("travelType", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return (
          <Badge variant="outline" className="capitalize">
            {formatString(info.getValue<string>(), "titleCase")}
          </Badge>
        );
      },
      enableSorting: false,
      enableHiding: true,
    }),

    columnHelper.accessor("ticketCategory", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return (
          <Badge variant="outline">
            {formatString(info.getValue<string>(), "titleCase")}
          </Badge>
        );
      },
      enableSorting: false,
      enableHiding: true,
    }),

    columnHelper.accessor("price", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span>${info.getValue()}</span>;
      },
      enableSorting: true,
      enableHiding: true,
    }),

    columnHelper.accessor("status", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span>{info.getValue()}</span>;
      },
      enableSorting: false,
      enableHiding: true,
    }),

    columnHelper.accessor("order", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span className="">{info.getValue()}</span>;
      },
      enableSorting: true,
      enableHiding: true,
    }),

    columnHelper.accessor("departureDate", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span>{format(info.getValue(), "dd MMM, yyyy")}</span>;
      },
      enableSorting: false,
      enableHiding: true,
    }),

    columnHelper.accessor("returnDate", {
      header: (info) => (
        <DataTableColumnHeader
          column={info.column}
          columnHeaderMaps={travelFlightDealColumnHeaderrMaps}
        />
      ),
      cell: (info) => {
        return <span>{format(info.getValue(), "dd MMM, yyyy")}</span>;
      },
      enableSorting: false,
      enableHiding: true,
    }),

    columnHelper.display({
      id: "actions",
      cell: (info) => {
        return (
          <TravelFlightDealTableRowActions rowId={info.row.getValue("id")} />
        );
      },
      enableSorting: false,
      enableHiding: false,
    }),
  ];
