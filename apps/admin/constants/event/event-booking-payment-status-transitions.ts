import { EventBookingPaymentStatusEnum } from "@workspace/types/event";

const eventBookingPaymentStatusTransitions: Record<
  EventBookingPaymentStatusEnum,
  EventBookingPaymentStatusEnum[]
> = {
  [EventBookingPaymentStatusEnum.PENDING]: [
    EventBookingPaymentStatusEnum.PENDING,
    EventBookingPaymentStatusEnum.PAID,
    EventBookingPaymentStatusEnum.FAILED,
  ],
  [EventBookingPaymentStatusEnum.PAID]: [
    EventBookingPaymentStatusEnum.PAID,
    EventBookingPaymentStatusEnum.FAILED,
  ],
  [EventBookingPaymentStatusEnum.FAILED]: [
    EventBookingPaymentStatusEnum.FAILED,
  ],
};

export { eventBookingPaymentStatusTransitions };
