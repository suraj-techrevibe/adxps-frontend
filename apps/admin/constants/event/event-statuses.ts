import { EventStatusEnum } from "@workspace/types/event";

export const eventStatuses = [
  {
    label: "Draft",
    value: EventStatusEnum.DRAFT,
    className: "bg-primary text-white",
  },
  {
    label: "Pending Review",
    value: EventStatusEnum.PENDING_REVIEW,
    className: "bg-blue-500 dark:bg-blue-600 text-white",
  },
  {
    label: "Published",
    value: EventStatusEnum.PUBLISHED,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Archived",
    value: EventStatusEnum.ARCHIVED,
    className: "bg-destructive text-white",
  },
];
