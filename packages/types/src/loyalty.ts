export enum LoyaltyTransactionTypeEnum {
  EARN = "EARN",
  REDEEM = "REDEEM",
  ADJUST = "ADJUST",
  EXPIRE = "EXPIRE",
  REFUND = "REFUND",
  CANCEL = "CANCEL",
}

export enum LoyaltyTransactionSourceEnum {
  "SIGNUP" = "SIGNUP",
  "REFERAL" = "REFERAL",
  "TAX_FILING" = "TAX_FILING",
  "TAX_EXPERT_BOOKING" = "TAX_EXPERT_BOOKING",
  "TRAVEL_FLIGHT_BOOKING" = "TRAVEL_FLIGHT_BOOKING",
  "TRAVEL_PACKAGE_BOOKING" = "TRAVEL_PACKAGE_BOOKING",
  "CONSULT_APPOINTMENT_BOOKING" = "CONSULT_APPOINTMENT_BOOKING",
  "CONSULT_INSTRUCTOR_BOOKING" = "CONSULT_INSTRUCTOR_BOOKING",
  "EVENT_BOOKING" = "EVENT_BOOKING",
  "REMITTANCE" = "REMITTANCE",
  "VOUCHER" = "VOUCHER",
}

export type LoyaltyTransaction = {
  id: string;
  userId: string;
  transactionType: LoyaltyTransactionTypeEnum;
  points: number;
  source: LoyaltyTransactionSourceEnum;
  referenceId: string;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
};

export type ModifiedLoyaltyTransaction = {
  id: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  transactionType: LoyaltyTransactionTypeEnum;
  points: number;
  source: LoyaltyTransactionSourceEnum;
  referenceId: string;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
};
