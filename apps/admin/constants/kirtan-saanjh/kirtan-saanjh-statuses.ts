import {
  BookingWorkflowStatusEnum,
  BookingPaymentStatusEnum,
  KirtanSaanjhUpdateStatusEnum,
} from "@workspace/types/kirtan-saanjh";

export const kirtanSaanjhWorkflowStatuses = [
  {
    label: "Submitted",
    value: BookingWorkflowStatusEnum.SUBMITTED,
    className: "bg-blue-500 text-white",
  },
  {
    label: "In Progress",
    value: BookingWorkflowStatusEnum.IN_PROGRESS,
    className: "bg-amber-500 text-white",
  },
  {
    label: "On Hold",
    value: BookingWorkflowStatusEnum.ON_HOLD,
    className: "bg-orange-500 text-white",
  },
  {
    label: "Completed",
    value: BookingWorkflowStatusEnum.COMPLETED,
    className: "bg-teal-500 text-white",
  },
  {
    label: "Cancelled",
    value: BookingWorkflowStatusEnum.CANCELLED,
    className: "bg-destructive text-white",
  },
];

export const kirtanSaanjhUpdateStatuses = [
  {
    label: "Draft",
    value: KirtanSaanjhUpdateStatusEnum.DRAFT,
    className: "bg-gray-500 text-white",
  },
  {
    label: "Published",
    value: KirtanSaanjhUpdateStatusEnum.PUBLISHED,
    className: "bg-teal-500 text-white",
  },
];

export const kirtanSaanjhPaymentStatuses = [
  {
    label: "Pending",
    value: BookingPaymentStatusEnum.PENDING,
    className: "bg-amber-500 text-white",
  },
  {
    label: "Not Required",
    value: BookingPaymentStatusEnum.NOT_REQUIRED,
    className: "bg-gray-500 text-white",
  },
  {
    label: "Paid",
    value: BookingPaymentStatusEnum.PAID,
    className: "bg-teal-500 text-white",
  },
  {
    label: "Refunded",
    value: BookingPaymentStatusEnum.REFUNDED,
    className: "bg-purple-500 text-white",
  },
  {
    label: "Failed",
    value: BookingPaymentStatusEnum.FAILED,
    className: "bg-destructive text-white",
  },
];
