"use client";

import { format } from "date-fns";
import { createColumnHelper } from "@tanstack/react-table";
import { SendIcon } from "lucide-react";
import Link from "next/link";

import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";
import { EventInfo, EventStatusEnum } from "@workspace/types/event";
import { useSubmitEventForReviewMutation } from "@/store/api/eventApi";
import { Avatar, AvatarFallback, AvatarImage } from "@workspace/ui/components/avatar";

const columnHelper = createColumnHelper<EventInfo>();

const statusStyles: Record<string, string> = {
  [EventStatusEnum.PUBLISHED]: "bg-green-100 text-green-800 border-green-200",
  [EventStatusEnum.DRAFT]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [EventStatusEnum.PENDING_REVIEW]: "bg-blue-100 text-blue-800 border-blue-200",
  [EventStatusEnum.ARCHIVED]: "bg-gray-100 text-gray-800 border-gray-200",
};

function SubmitForReviewButton({ eventId }: { eventId: string }) {
  const [submitForReview, { isLoading }] = useSubmitEventForReviewMutation();

  async function handleSubmit() {
    try {
      await submitForReview(eventId).unwrap();
      toast.success("Event submitted for review");
    } catch {
      toast.error("Failed to submit event for review");
    }
  }

  return (
    <Button
      size="sm"
      variant="outline"
      disabled={isLoading}
      onClick={handleSubmit}
      className="h-7 text-xs gap-1"
    >
      <SendIcon size={12} />
      Submit for Review
    </Button>
  );
}

export const myEventsColumns = [
  columnHelper.accessor("id", {
    header: "#",
    cell: (info) => (
      <div className="max-w-10 text-muted-foreground text-sm">
        {(info.row.index + 1).toString().padStart(2, "0")}
      </div>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("title", {
    header: "Event",
    cell: (info) => (
      <p className="w-52 text-wrap font-medium">
        <a
          href={`/organiser/my-events/${info.row.original.id}`}
          className="hover:underline"
        >
          {info.getValue()}
        </a>
      </p>
    ),
  }),

  columnHelper.accessor("categories", {
    header: "Category",
    cell: (info) => (
      <div className="flex gap-1 flex-wrap">
        {info.getValue().map((c) => (
          <Badge key={c} variant="outline">
            {c}
          </Badge>
        ))}
      </div>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("venue", {
    header: "Venue",
    cell: (info) => (
      <p className="text-sm text-muted-foreground w-36 text-wrap">
        {info.getValue().name}, {info.getValue().city}
      </p>
    ),
    enableSorting: false,
  }),

  columnHelper.display({
    id: "team",
    header: "Team",
    cell: (info) => {
      const event = info.row.original;
      const members = event.managementUsers ?? [];
      const visibleMembers = members.slice(0, 4);
      return (
        <Link href={`/organiser/my-events/${event.id}/team`} prefetch={false} className="flex items-center hover:opacity-80" title="View event team">
          {visibleMembers.length ? visibleMembers.map((member, index) => {
            const rawUserId = member.userId as unknown;
            const populatedUser =
              typeof rawUserId === "object" && rawUserId !== null && "name" in rawUserId
                ? (rawUserId as { name?: string; avatar?: string })
                : member.user;
            const name = populatedUser?.name ?? "Team member";
            return (
              <Avatar key={`${member.userId}-${index}`} className="size-7 border-2 border-background -ml-2 first:ml-0">
                <AvatarImage src={populatedUser?.avatar ?? ""} alt={name} />
                <AvatarFallback className="text-[10px]">{name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
            );
          }) : <span className="text-xs text-muted-foreground">No team</span>}
          {members.length > 4 && <span className="ml-1 text-xs text-muted-foreground">+{members.length - 4}</span>}
        </Link>
      );
    },
    enableSorting: false,
  }),

  columnHelper.accessor("schedule.occurrences", {
    header: "Date",
    cell: (info) => {
      const start = info.getValue()[0]?.start;
      return (
        <span className="text-sm whitespace-nowrap">
          {start ? format(new Date(start), "dd MMM yyyy, HH:mm") : "—"}
        </span>
      );
    },
    enableSorting: false,
  }),

  columnHelper.accessor("isFree", {
    header: "Pricing",
    cell: (info) => (
      <Badge variant="outline">{info.getValue() ? "Free" : "Paid"}</Badge>
    ),
    enableSorting: false,
  }),

  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => {
      const s = info.getValue();
      return (
        <Badge variant="outline" className={statusStyles[s] ?? ""}>
          {s.replace(/_/g, " ").charAt(0) +
            s.replace(/_/g, " ").slice(1).toLowerCase()}
        </Badge>
      );
    },
    enableSorting: false,
  }),

  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: (info) => {
      const status = info.row.original.status;
      if (status === EventStatusEnum.DRAFT) {
        return <SubmitForReviewButton eventId={info.row.original.id} />;
      }
      return null;
    },
    enableSorting: false,
  }),
];
