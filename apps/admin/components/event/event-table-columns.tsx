"use client";

import { format } from "date-fns";
import { PinIcon, StarIcon } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { EventTableRowActions } from "@/components/event/event-table-row-actions";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";

import {
  EventInfo,
  EventOrganizer,
  EventScheduleOccurence,
  EventVenue,
} from "@workspace/types/event";
import { cn } from "@workspace/ui/lib/utils";
import { formatString } from "@workspace/utils/format-string";
import { eventStatuses } from "@/constants/event/event-statuses";
import { eventColumnHeaderMaps } from "@/constants/event/event-column-headers";

const columnHelper = createColumnHelper<EventInfo>();

export const eventTableColumns = [
  columnHelper.accessor("id", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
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
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return <p className="w-48 text-wrap">{info.getValue<string>()}</p>;
    },
    enableSorting: true,
    enableHiding: false,
  }),

  columnHelper.accessor("categories", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex gap-1 flex-wrap">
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
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const venue = info.getValue<EventVenue>();

      return <p className="w-28 text-wrap">{venue.name}</p>;
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("schedule.occurrences", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const startDate =
        info.getValue<EventScheduleOccurence[]>()[0]?.start ?? "";
      return <span className="truncate">{format(startDate, "PPp")}</span>;
    },
    enableSorting: true,
    enableHiding: true,
  }),

  columnHelper.accessor("isFree", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <div className="flex gap-1 flex-wrap">
          <Badge variant="outline">
            {info.getValue<boolean>() ? "Free" : "Paid"}
          </Badge>

          {info.row.original.isExternalEvent && (
            <Badge variant="outline">External</Badge>
          )}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("organizer", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return (
        <p className="w-20 text-wrap">{info.getValue<EventOrganizer>().name}</p>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("isFeatured", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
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

  columnHelper.accessor("isEOM", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      return info.getValue<boolean>() ? (
        <Badge className="bg-amber-500 text-white hover:bg-amber-600 gap-1">
          <StarIcon className="size-3" />
          MOE
        </Badge>
      ) : (
        <span>-</span>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("status", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => {
      const status = eventStatuses.find(
        (event) => event.value === info.getValue<string>()
      );

      return (
        <Badge variant="outline" className={cn(status?.className)}>
          {status?.label ?? "-"}
        </Badge>
      );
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
