export enum VoucherStatusEnum {
  ACTIVE = "ACTIVE",
  USED = "USED",
  EXPIRED = "EXPIRED",
  REVOKED = "REVOKED",
}

export type Voucher = {
  id: string;
  code: string;
  userId: string;
  amount: number;
  currency: string;
  pointsUsed: number;
  status: VoucherStatusEnum;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
};

export type VoucherChangeStatusPayload = {
  id: string;
  body: {
    status: string;
  };
};

export type ConvertLoyaltyPointsPayload = {
  points: number;
};
