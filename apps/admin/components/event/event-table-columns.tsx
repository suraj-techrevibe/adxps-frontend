"use client";

import React from "react";
import { format } from "date-fns";
import { PinIcon, StarIcon } from "lucide-react";
import { createColumnHelper, Row } from "@tanstack/react-table";

import { Badge } from "@workspace/ui/components/badge";
import { EventTableRowActions } from "@/components/event/event-table-row-actions";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Spinner } from "@workspace/ui/components/spinner";
import { toast } from "@workspace/ui/components/sonner";

import {
  EventInfo,
  EventOrganizer,
  EventScheduleOccurence,
  EventStatusEnum,
  EventVenue,
} from "@workspace/types/event";
import { cn } from "@workspace/ui/lib/utils";
import { formatString } from "@workspace/utils/format-string";
import { eventStatuses } from "@/constants/event/event-statuses";
import { eventColumnHeaderMaps } from "@/constants/event/event-column-headers";
import {
  useChangeEventStatusMutation,
  useFeatureEventMutation,
  useSetEventEOMMutation,
} from "@/store/api/event-api";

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
        </div>
      );
    },
    enableSorting: false,
    enableHiding: true,
  }),

  columnHelper.accessor("isExternalEvent", {
    header: (info) => (
      <DataTableColumnHeader
        column={info.column}
        columnHeaderMaps={eventColumnHeaderMaps}
      />
    ),
    cell: (info) => (
      <Badge variant="outline">
        {info.getValue<boolean>() ? "External" : "Internal"}
      </Badge>
    ),
    enableSorting: true,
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
    cell: (info) => <PinnedCell row={info.row} />,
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
    cell: (info) => <EOMCell row={info.row} />,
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
    cell: (info) => <EventStatusCell row={info.row} />,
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

const eventStatusTransitions: Partial<Record<EventStatusEnum, EventStatusEnum[]>> = {
  [EventStatusEnum.DRAFT]: [EventStatusEnum.PUBLISHED],
  [EventStatusEnum.PUBLISHED]: [EventStatusEnum.ARCHIVED],
  [EventStatusEnum.ARCHIVED]: [EventStatusEnum.PUBLISHED],
};

function EventStatusCell({ row }: { row: Row<EventInfo> }) {
  const [changeStatus, { isLoading }] = useChangeEventStatusMutation();

  const currentStatus = row.original.status;
  const statusOption = eventStatuses.find((s) => s.value === currentStatus);
  const allowedTransitions = eventStatusTransitions[currentStatus] ?? [];

  async function handleStatusChange(status: EventStatusEnum) {
    try {
      await changeStatus({ id: row.original.id, body: { status } }).unwrap();
      toast.success("Event status updated");
    } catch {
      toast.error("Failed to update event status");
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
          const option = eventStatuses.find((s) => s.value === status);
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

function PinnedCell({ row }: { row: Row<EventInfo> }) {
  const [featureEvent, { isLoading }] = useFeatureEventMutation();
  const isPinned = row.original.isFeatured;
  const isPublished = row.original.status === EventStatusEnum.PUBLISHED;

  async function handleToggle() {
    try {
      await featureEvent({ id: row.original.id, body: { isFeatured: !isPinned } }).unwrap();
      toast.success(isPinned ? "Event unpinned" : "Event pinned");
    } catch {
      toast.error(isPinned ? "Failed to unpin event" : "Failed to pin event");
    }
  }

  if (!isPublished) return <span>-</span>;

  return (
    <button
      onClick={handleToggle}
      disabled={isLoading}
      className="cursor-pointer disabled:opacity-50"
    >
      {isLoading ? (
        <Spinner className="size-4" />
      ) : (
        <PinIcon className={cn("size-4", isPinned ? "fill-current text-primary" : "text-muted-foreground")} />
      )}
    </button>
  );
}

function EOMCell({ row }: { row: Row<EventInfo> }) {
  const [setEOM, { isLoading }] = useSetEventEOMMutation();
  const isEOM = row.original.isEOM;
  const isPublished = row.original.status === EventStatusEnum.PUBLISHED;

  async function handleToggle() {
    try {
      await setEOM({ id: row.original.id, body: { isEOM: !isEOM } }).unwrap();
      toast.success(isEOM ? "Removed Event of the Month" : "Set as Event of the Month");
    } catch {
      toast.error(isEOM ? "Failed to remove MOE" : "Failed to set MOE");
    }
  }

  if (!isPublished) return <span>-</span>;

  return (
    <button
      onClick={handleToggle}
      disabled={isLoading}
      className="cursor-pointer disabled:opacity-50"
    >
      {isLoading ? (
        <Spinner className="size-4" />
      ) : (
        <StarIcon className={cn("size-4", isEOM ? "fill-current text-amber-500" : "text-muted-foreground")} />
      )}
    </button>
  );
}
