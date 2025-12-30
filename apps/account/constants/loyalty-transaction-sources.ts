import { LoyaltyTransactionSourceEnum } from "@workspace/types/loyalty";

export const LoyaltyTransactionSources = [
  {
    label: "Signup",
    value: LoyaltyTransactionSourceEnum.SIGNUP,
  },
  {
    label: "Referral",
    value: LoyaltyTransactionSourceEnum.REFERAL,
  },
  {
    label: "Tax filing",
    value: LoyaltyTransactionSourceEnum.TAX_FILING,
  },
  {
    label: "Tax expert booking",
    value: LoyaltyTransactionSourceEnum.TAX_EXPERT_BOOKING,
  },
  {
    label: "Flight booking",
    value: LoyaltyTransactionSourceEnum.TRAVEL_FLIGHT_BOOKING,
  },
  {
    label: "Travel package booking",
    value: LoyaltyTransactionSourceEnum.TRAVEL_PACKAGE_BOOKING,
  },
  {
    label: "Consultation appointment",
    value: LoyaltyTransactionSourceEnum.CONSULT_APPOINTMENT_BOOKING,
  },
  {
    label: "Consult Instructor booking",
    value: LoyaltyTransactionSourceEnum.CONSULT_INSTRUCTOR_BOOKING,
  },
  {
    label: "Event booking",
    value: LoyaltyTransactionSourceEnum.EVENT_BOOKING,
  },
  {
    label: "Remittance",
    value: LoyaltyTransactionSourceEnum.REMITTANCE,
  },
  {
    label: "Voucher",
    value: LoyaltyTransactionSourceEnum.VOUCHER,
  },
];
