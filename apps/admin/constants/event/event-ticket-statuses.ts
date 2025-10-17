import { EventBookingTicketStatusEnum } from "@workspace/types/event";

export const eventTicketStatuses = [
  {
    label: "Valid",
    value: EventBookingTicketStatusEnum.VALID,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Check in",
    value: EventBookingTicketStatusEnum.CHECKED_IN,
    className: "bg-blue-500 dark:bg-blue-600 text-white",
  },
  {
    label: "Refunded",
    value: EventBookingTicketStatusEnum.REFUNDED,
    className: "bg-primary text-white",
  },
  {
    label: "Cancelled",
    value: EventBookingTicketStatusEnum.CANCELLED,
    className: "bg-destructive text-white",
  },
];
