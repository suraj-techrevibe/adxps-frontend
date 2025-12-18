import { BookingWorkflowStatusEnum } from "@workspace/types/shared";

export const bookingWorkflowStatuses = [
  {
    label: "Submitted",
    value: BookingWorkflowStatusEnum.SUBMITTED,
    className: "bg-blue-500 dark:bg-blue-600 text-white",
  },
  {
    label: "In Progress",
    value: BookingWorkflowStatusEnum.IN_PROGRESS,
    className: "bg-primary text-white",
  },
  {
    label: "On Hold",
    value: BookingWorkflowStatusEnum.ON_HOLD,
    className: "bg-violet-500 dark:bg-violet-600 text-white",
  },
  {
    label: "Completed",
    value: BookingWorkflowStatusEnum.COMPLETED,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Cancelled",
    value: BookingWorkflowStatusEnum.CANCELLED,
    className: "bg-destructive text-white",
  },
];
