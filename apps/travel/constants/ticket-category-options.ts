import { TicketCategoryEnum } from "@workspace/types/travel";

export const ticketCategoryOptions = [
  {
    label: "Economy",
    value: TicketCategoryEnum.ECONOMY,
  },
  {
    label: "Premium Economy",
    value: TicketCategoryEnum.PREMIUM_ECONOMY,
  },
  {
    label: "Business Class",
    value: TicketCategoryEnum.BUSINESS_CLASS,
  },
  {
    label: "First Class",
    value: TicketCategoryEnum.FIRST_CLASS,
  },
];
