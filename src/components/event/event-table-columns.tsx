"use client";

import { PinIcon } from "lucide-react";
import { formatInTimeZone } from "date-fns-tz";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

import {
  EventInfo,
  EventOrganizer,
  EventSchedule,
  EventVenue,
} from "@/types/event";
import { Badge } from "@/components/ui/badge";
import { getTzAbbreviation } from "@/lib/date-utils";
import { formatToTitleCase } from "@/lib/string-utils";
import { eventColumnHeaderrMaps } from "@/constants/event/event-column-headers";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { EventTableRowActions } from "@/components/event/event-table-row-actions";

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
    enableSorting: false,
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
              <Badge key={category} variant="secondary">
                {formatToTitleCase(category)}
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

  columnHelper.accessor("schedule", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderrMaps}
      />
    ),
    cell: (info) => {
      const schedule = info.getValue<EventSchedule>();

      return (
        <span className="truncate">
          {formatInTimeZone(
            schedule.start,
            schedule.timezone,
            "EEE, dd MMM yyyy, hh:mm aa"
          )}
          &nbsp;({getTzAbbreviation(schedule.timezone)})
        </span>
      );
    },
    enableSorting: false,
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
