import { EventBookingPaymentMethodEnum } from "@workspace/types/event";

export const eventBookingPaymentMethods = [
  {
    label: "Card",
    value: EventBookingPaymentMethodEnum.CARD,
  },
  {
    label: "Cash",
    value: EventBookingPaymentMethodEnum.CASH,
  },
  {
    label: "Free",
    value: EventBookingPaymentMethodEnum.FREE,
  },
];
