import { CareerStatusEnum } from "@workspace/types/career";

export const careerStatuses = [
  {
    label: "Draft",
    value: CareerStatusEnum.DRAFT,
    className: "bg-primary text-white",
  },
  {
    label: "Published",
    value: CareerStatusEnum.PUBLISHED,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Archived",
    value: CareerStatusEnum.ARCHIVED,
    className: "bg-destructive text-white",
  },
];
