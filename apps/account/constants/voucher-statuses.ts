import { VoucherStatusEnum } from "@workspace/types/voucher";

export const voucherStatuses = [
  {
    label: "Active",
    value: VoucherStatusEnum.ACTIVE,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Used",
    value: VoucherStatusEnum.USED,
    className: "bg-primary text-white",
  },
  {
    label: "Expired",
    value: VoucherStatusEnum.EXPIRED,
    className: "bg-gray-300 dark:bg-gray-200 text-black",
  },
  {
    label: "Revoked",
    value: VoucherStatusEnum.REVOKED,
    className: "bg-destructive text-white",
  },
];
