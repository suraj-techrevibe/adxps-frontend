import { LoyaltyTransactionTypeEnum } from "@workspace/types/loyalty";

export const LoyaltyTransactionTypes = [
  {
    label: "Earned",
    value: LoyaltyTransactionTypeEnum.EARN,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Redeemed",
    value: LoyaltyTransactionTypeEnum.REDEEM,
    className: "bg-blue-500 dark:bg-blue-600 text-white",
  },
  {
    label: "Adjusted",
    value: LoyaltyTransactionTypeEnum.ADJUST,
    className: "bg-primary text-white",
  },
  {
    label: "Expired",
    value: LoyaltyTransactionTypeEnum.EXPIRE,
    className: "bg-gray-300 dark:bg-gray-2d00 text-black",
  },
  {
    label: "Refunded",
    value: LoyaltyTransactionTypeEnum.REFUND,
    className: "bg-destructive text-white",
  },
  {
    label: "Canceled",
    value: LoyaltyTransactionTypeEnum.CANCEL,
    className: "bg-destructive text-white",
  },
];
