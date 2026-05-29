"use client";

import Link from "next/link";
import React from "react";
import { EllipsisIcon, UsersIcon, MailPlusIcon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import {
  useChangeEventStatusMutation,
  useFeatureEventMutation,
  useSetEventEOMMutation,
  useApproveEventMutation,
  useRejectEventMutation,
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
  const [changeEventStatus] = useChangeEventStatusMutation();
  const [featureEvent] = useFeatureEventMutation();
  const [setEventEOM] = useSetEventEOMMutation();
  const [approveEvent] = useApproveEventMutation();
  const [rejectEvent] = useRejectEventMutation();
  const profile = useAppSelector((state) => state.profile.info);

  async function handleChangeEventStatus(status: EventStatusEnum) {
    try {
      await changeEventStatus({
        id: row.original.id,
        body: {
          status,
        },
      }).unwrap();
    } catch {
      let errorMessage = "Failed to change status";

      if (status === EventStatusEnum.PUBLISHED) {
        errorMessage = "Failed to publish event";
      } else if (status === EventStatusEnum.ARCHIVED) {
        errorMessage = "Failed to archive event";
      }

      toast.error(errorMessage);
    }
  }

  async function handleFeatureEvent() {
    try {
      await featureEvent({
        id: row.original.id,
        body: {
          isFeatured: !row.original.isFeatured,
        },
      }).unwrap();
    } catch {
      toast.error(
        row.original.isFeatured
          ? "Failed to unpin event"
          : "Failed to pin event"
      );
    }
  }

  async function handleToggleEOM() {
    try {
      await setEventEOM({
        id: row.original.id,
        body: {
          isEOM: !row.original.isEOM,
        },
      }).unwrap();
    } catch {
      toast.error(
        row.original.isEOM
          ? "Failed to remove Event of the Month"
          : "Failed to set Event of the Month"
      );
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

        {row.original.status === EventStatusEnum.PUBLISHED ? (
          <>
            <DropdownMenuItem onClick={handleFeatureEvent}>
              {row.original.isFeatured ? "Unpin" : "Pin"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleToggleEOM}>
              {row.original.isEOM ? "Remove MOE" : "Set as MOE"}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleChangeEventStatus(EventStatusEnum.ARCHIVED)}
            >
              Archive
            </DropdownMenuItem>
          </>
        ) : row.original.status === EventStatusEnum.PENDING_REVIEW ? (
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
        ) : (
          <DropdownMenuItem
            onClick={() => handleChangeEventStatus(EventStatusEnum.PUBLISHED)}
          >
            Publish
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>

    <EventGuestInviteDialog
      eventInfo={row.original}
      isDialogOpen={isInviteDialogOpen}
      handleChangeDialog={setIsInviteDialogOpen}
    />
    </>
  );
}
