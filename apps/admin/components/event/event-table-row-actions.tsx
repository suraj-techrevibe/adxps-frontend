"use client";

import Link from "next/link";
import React from "react";
import { EllipsisIcon, Trash2Icon, UsersIcon, MailPlusIcon, ClipboardListIcon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@workspace/ui/components/alert-dialog";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import {
  useApproveEventMutation,
  useRejectEventMutation,
  useDeleteEventMutation,
} from "@/store/api/event-api";
import { EventInfo, EventStatusEnum } from "@workspace/types/event";
import { useAppSelector } from "@/hooks/use-app-selector";
import { UserRoleEnum } from "@workspace/types/user";
import { EventGuestInviteDialog } from "@/components/event/event-guest-invite-dialog";

interface EventTableRowActionsProps {
  row: Row<EventInfo>;
}

export function EventTableRowActions({ row }: EventTableRowActionsProps) {
  const [isInviteDialogOpen, setIsInviteDialogOpen] = React.useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [approveEvent] = useApproveEventMutation();
  const [rejectEvent] = useRejectEventMutation();
  const [deleteEvent, { isLoading: deleting }] = useDeleteEventMutation();
  const profile = useAppSelector((state) => state.profile.info);

  async function handleDelete() {
    try {
      await deleteEvent(row.original.id).unwrap();
      toast.success("Event deleted");
    } catch {
      toast.error("Failed to delete event");
    }
  }

  return (
    <>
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
      <DropdownMenuContent align="end" className="w-48">
        <Link href={`/events/${row.original.id}`} prefetch={false}>
          <DropdownMenuItem>View</DropdownMenuItem>
        </Link>
        <Link href={`/events/${row.original.id}/edit`} prefetch={false}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>
        <Link href={`/events/${row.original.id}/bookings`} prefetch={false}>
          <DropdownMenuItem>
            <ClipboardListIcon className="mr-2 h-4 w-4" />
            List Bookings
          </DropdownMenuItem>
        </Link>

        {/* Show Manage Users button only for super admin and module admin (not agents) */}
        {profile && 
         (profile.role === UserRoleEnum.SUPER_ADMIN || 
          profile.role === UserRoleEnum.EVENT_ADMIN ||
          profile.role === UserRoleEnum.TRAVEL_ADMIN ||
          profile.role === UserRoleEnum.CONSULT_ADMIN ||
          profile.role === UserRoleEnum.TAXATION_ADMIN) && (
          <Link href={`/events/${row.original.id}/manage-users`} prefetch={false}>
            <DropdownMenuItem>
              <UsersIcon className="mr-2 h-4 w-4" />
              Manage Users
            </DropdownMenuItem>
          </Link>
        )}

        <DropdownMenuItem onClick={() => setIsInviteDialogOpen(true)}>
          <MailPlusIcon className="mr-2 h-4 w-4" />
          Invite Guest
        </DropdownMenuItem>

        {row.original.status === EventStatusEnum.PENDING_REVIEW && (
          <>
            <DropdownMenuItem
              onClick={async () => {
                try {
                  await approveEvent(row.original.id).unwrap();
                  toast.success("Event approved and published");
                } catch {
                  toast.error("Failed to approve event");
                }
              }}
            >
              Approve
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={async () => {
                try {
                  await rejectEvent(row.original.id).unwrap();
                  toast.success("Event rejected, returned to draft");
                } catch {
                  toast.error("Failed to reject event");
                }
              }}
            >
              Reject
            </DropdownMenuItem>
          </>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          disabled={deleting}
          onSelect={(e) => { e.preventDefault(); setDeleteDialogOpen(true); }}
        >
          <Trash2Icon className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Event</AlertDialogTitle>
          <AlertDialogDescription>
            Delete this event? This will soft-delete it from the system.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>

    <EventGuestInviteDialog
      eventInfo={row.original}
      isDialogOpen={isInviteDialogOpen}
      handleChangeDialog={setIsInviteDialogOpen}
    />
    </>
  );
}
