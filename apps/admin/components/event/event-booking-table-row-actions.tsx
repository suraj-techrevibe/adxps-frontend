"use client";

import Link from "next/link";
import { EllipsisIcon } from "lucide-react";
import { Row } from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";

import { EventBooking } from "@workspace/types/event";
import { useChangeEventBookingPaymentByIdMutation } from "@/store/api/event-api";
import { eventBookingPaymentStatuses } from "@/constants/event/event-booking-payment-statuses";
import { eventBookingPaymentStatusTransitions } from "@/constants/event/event-booking-payment-status-transitions";

interface EventBookingTableRowActionsProps {
  row: Row<EventBooking>;
}

export function EventBookingTableRowActions({
  row,
}: EventBookingTableRowActionsProps) {
  const [changePayment] = useChangeEventBookingPaymentByIdMutation();

  async function handleChangeUserRole(status: string) {
    try {
      const payload = {
        id: row.original.id,
        body: {
          status,
        },
      };
      await changePayment(payload).unwrap();
      toast.success("Change payment status successfully");
    } catch {
      toast.error("Failed to change payment status");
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
        <Link href={`/event-bookings/${row.original.id}`} prefetch={false}>
          <DropdownMenuItem>View</DropdownMenuItem>
        </Link>

        <DropdownMenuSeparator />
        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
        <DropdownMenuGroup>
          {eventBookingPaymentStatuses.map((option) => {
            return (
              <DropdownMenuCheckboxItem
                key={option.value}
                checked={row.original.payment.status === option.value}
                onCheckedChange={(value) =>
                  value && handleChangeUserRole(option.value)
                }
                disabled={
                  !eventBookingPaymentStatusTransitions[
                    row.original.payment.status
                  ].includes(option.value)
                }
              >
                {option.label}
              </DropdownMenuCheckboxItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
