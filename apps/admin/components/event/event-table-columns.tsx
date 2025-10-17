"use client";

import { format } from "date-fns";
import { PinIcon } from "lucide-react";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { EventTableRowActions } from "@/components/event/event-table-row-actions";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";

import {
  EventInfo,
  EventOrganizer,
  EventScheduleOccurence,
  EventVenue,
} from "@workspace/types/event";
import { formatString } from "@workspace/utils/format-string";
import { eventColumnHeaderrMaps } from "@/constants/event/event-column-headers";

const columnHelper = createColumnHelper<EventInfo>();

export const eventTableColumns: ColumnDef<EventInfo, any>[] = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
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

  columnHelper.accessor("title", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span className="truncate">{info.getValue<string>()}</span>;
    },
    enableSorting: true,
    enableHiding: false,
  }),

  columnHelper.accessor("categories", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex gap-2 flex-wrap">
          {info.getValue<string[]>().map((category) => {
            return (
              <Badge key={category} variant="outline">
                {formatString(category, "titleCase")}
              </Badge>
            );
          })}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: false,
  }),

  columnHelper.accessor("venue", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      const venue = info.getValue<EventVenue>();

      return <span className="truncate">{venue.name}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("schedule.occurrences", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      const startDate = info.getValue<EventScheduleOccurence[]>()[0]?.start!;
      return <span className="truncate">{format(startDate, "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("organizer", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return (
        <span className="truncate">{info.getValue<EventOrganizer>().name}</span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("isFeatured", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return (
        <span>
          {info.getValue<boolean>() ? <PinIcon className="size-4" /> : "-"}
        </span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("isHidden", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      return <span>{info.getValue<boolean>() ? "Archived" : "Published"}</span>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.display({
    id: "actions",
    cell: (info) => {
      return <EventTableRowActions row={info.row} />;
    },
    enableSorting: false,
    enableHiding: false,
  }),
];
