"use client";

import Link from "next/link";
import { EllipsisIcon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EventInfo } from "@/types/event";
import { Button } from "@/components/ui/button";
import { useChangeEventStatusMutation } from "@/store/api/eventApi";
import { toast } from "sonner";

interface EventTableRowActionsProps {
  row: Row<EventInfo>;
}

export function EventTableRowActions({ row }: EventTableRowActionsProps) {
  const [changeEventStatus] = useChangeEventStatusMutation();

  async function handleChangeEventStatus() {
    try {
      await changeEventStatus({
        id: row.original.id,
        body: {
          isHidden: !row.original.isHidden,
        },
      }).unwrap();
    } catch (error) {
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
        <Link href={`/admin/events/${row.original.id}/edit`} prefetch={false}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>
        <DropdownMenuItem onClick={handleChangeEventStatus}>
          {row.original.isHidden ? "Publish" : "Archive"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
