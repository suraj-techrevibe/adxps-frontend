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

import { useChangeEventStatusMutation } from "@/store/api/event-api";
import { EventChangeStatusPayload, EventInfo } from "@workspace/types/event";

interface EventTableRowActionsProps {
  row: Row<EventInfo>;
}

export function EventTableRowActions({ row }: EventTableRowActionsProps) {
  const [changeEventStatus] = useChangeEventStatusMutation();

  async function handleChangeEventStatus(action: "pin" | "archive") {
    try {
      const payload: EventChangeStatusPayload["body"] = {};

      if (action === "pin") {
        payload.isFeatured = !row.original.isFeatured;
      }

      if (action === "archive") {
        payload.isHidden = !row.original.isHidden;
      }

      await changeEventStatus({
        id: row.original.id,
        body: payload,
      }).unwrap();
    } catch {
      toast.error(
        row.original.isHidden
          ? "Failed to publish event"
          : "Failed to archive event"
      );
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
        <Link href={`/admin/events/${row.original.id}`} prefetch={false}>
          <DropdownMenuItem>View</DropdownMenuItem>
        </Link>
        <Link href={`/admin/events/${row.original.id}/edit`} prefetch={false}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>
        <DropdownMenuItem onClick={() => handleChangeEventStatus("pin")}>
          {row.original.isFeatured ? "Unpin" : "Pin"}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleChangeEventStatus("archive")}>
          {row.original.isHidden ? "Publish" : "Archive"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
