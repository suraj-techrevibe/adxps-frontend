import { EventBookingTicketStatusEnum } from "@workspace/types/event";

export const eventBookingTicketStatuses = [
  {
    label: "Valid",
    value: EventBookingTicketStatusEnum.VALID,
    className: "bg-green-500 dark:bg-green-600 text-white",
  },
  {
    label: "Check in",
    value: EventBookingTicketStatusEnum.CHECKED_IN,
    className: "bg-blue-500 dark:bg-blue-600 text-white",
  },
  {
    label: "Refunded",
    value: EventBookingTicketStatusEnum.REFUNDED,
    className: "bg-amber-500 dark:bg-amber-600 text-white",
  },
  {
    label: "Cancelled",
    value: EventBookingTicketStatusEnum.CANCELLED,
    className: "bg-zinc-500 dark:bg-zinc-600 text-white",
  },
];
