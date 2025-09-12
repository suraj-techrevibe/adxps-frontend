import { EventBookingTicketStatusEnum } from "@/types/event";

export const eventTicketStatuses = [
  {
    label: "Valid",
    value: EventBookingTicketStatusEnum.VALID,
  },
  {
    label: "Check in",
    value: EventBookingTicketStatusEnum.CHECKED_IN,
  },
  {
    label: "Refunded",
    value: EventBookingTicketStatusEnum.REFUNDED,
  },
  {
    label: "Cancelled",
    value: EventBookingTicketStatusEnum.CANCELLED,
  },
];
