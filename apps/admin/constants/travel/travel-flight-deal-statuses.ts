import { TravelFlightDealStatusEnum } from "@workspace/types/travel";

export const travelFlightDealStatuses = [
  {
    label: "Draft",
    value: TravelFlightDealStatusEnum.DRAFT,
    className: "bg-primary text-white",
  },
  {
    label: "Published",
    value: TravelFlightDealStatusEnum.PUBLISHED,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Archived",
    value: TravelFlightDealStatusEnum.ARCHIVED,
    className: "bg-destructive text-white",
  },
];
