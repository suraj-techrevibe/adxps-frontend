import { BookingPaymentStatusEnum } from "@workspace/types/shared";

export const bookingPaymentStatuses = [
  {
    label: "Pending",
    value: BookingPaymentStatusEnum.PENDING,
    className: "bg-primary text-white",
  },
  {
    label: "Free",
    value: BookingPaymentStatusEnum.NOT_REQUIRED,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Paid",
    value: BookingPaymentStatusEnum.PAID,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Refunded",
    value: BookingPaymentStatusEnum.REFUNDED,
    className: "bg-violet-500 dark:bg-violet-600 text-white",
  },
  {
    label: "Failed",
    value: BookingPaymentStatusEnum.FAILED,
    className: "bg-destructive text-white",
  },
];
