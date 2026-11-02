import { LoyaltyTransactionSourceEnum } from "@workspace/types/loyalty";

export const loyaltyTransactionSources = [
  {
    label: "Signing up",
    value: LoyaltyTransactionSourceEnum.SIGNUP,
  },
  {
    label: "A referral",
    value: LoyaltyTransactionSourceEnum.REFERAL,
  },
  {
    label: "Tax filing",
    value: LoyaltyTransactionSourceEnum.TAX_FILING,
  },
  {
    label: "Booking a tax expert",
    value: LoyaltyTransactionSourceEnum.TAX_EXPERT_BOOKING,
  },
  {
    label: "Booking a flight",
    value: LoyaltyTransactionSourceEnum.TRAVEL_FLIGHT_BOOKING,
  },
  {
    label: "Booking a travel package",
    value: LoyaltyTransactionSourceEnum.TRAVEL_PACKAGE_BOOKING,
  },
  {
    label: "Booking a consult appointment",
    value: LoyaltyTransactionSourceEnum.CONSULT_APPOINTMENT_BOOKING,
  },
  {
    label: "Booking an consult instructor",
    value: LoyaltyTransactionSourceEnum.CONSULT_INSTRUCTOR_BOOKING,
  },
  {
    label: "Booking an event ticket",
    value: LoyaltyTransactionSourceEnum.EVENT_BOOKING,
  },
  {
    label: "A remittance",
    value: LoyaltyTransactionSourceEnum.REMITTANCE,
  },
  {
    label: "A voucher",
    value: LoyaltyTransactionSourceEnum.VOUCHER,
  },
];
