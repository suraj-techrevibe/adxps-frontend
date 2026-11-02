import { EventBookingPaymentStatusEnum } from "@workspace/types/event";

export const eventBookingPaymentStatuses = [
  {
    label: "Pending",
    value: EventBookingPaymentStatusEnum.PENDING,
    className: "bg-primary text-white",
  },
  {
    label: "Paid",
    value: EventBookingPaymentStatusEnum.PAID,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Failed",
    value: EventBookingPaymentStatusEnum.FAILED,
    className: "bg-destructive text-white",
  },
];
