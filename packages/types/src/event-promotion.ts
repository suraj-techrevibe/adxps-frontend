export enum EventPromotionStatusEnum {
  DRAFT = "DRAFT",
  ACTIVE = "ACTIVE",
  PAUSED = "PAUSED",
  EXPIRED = "EXPIRED",
  EXHAUSTED = "EXHAUSTED",
  ARCHIVED = "ARCHIVED",
}

export enum EventPromotionTypeEnum {
  PROMO_CODE = "PROMO_CODE",
  VOUCHER = "VOUCHER",
}

export enum EventPromotionDiscountTypeEnum {
  PERCENTAGE = "PERCENTAGE",
  FIXED = "FIXED",
  STORED_VALUE = "STORED_VALUE",
}

export type EventPromotion = {
  id: string;
  eventId: string | null;
  type: EventPromotionTypeEnum;
  code: string;
  recipientEmail: string | null;
  discountType: EventPromotionDiscountTypeEnum;
  discountValue: number;
  initialBalance: number | null;
  balance: number | null;
  currency: string;
  eligibleTicketVariants: string[];
  minimumOrderAmount: number;
  maximumDiscountAmount: number | null;
  validFrom: string | null;
  validUntil: string | null;
  usageLimit: number | null;
  perCustomerLimit: number | null;
  usedCount: number;
  status: EventPromotionStatusEnum;
  createdBy: string | null;
  createdByRole: string | null;
  createdAt: string;
  updatedAt: string;
};

export type EventPromotionCreatePayload = {
  eventId: string;
  body: {
    code: string;
    recipientEmail?: string | null;
    discountType: EventPromotionDiscountTypeEnum;
    discountValue: number;
    currency: string;
    type?: EventPromotionTypeEnum;
    eligibleTicketVariants?: string[];
    minimumOrderAmount?: number;
    maximumDiscountAmount?: number | null;
    validFrom?: string | null;
    validUntil?: string | null;
    usageLimit?: number | null;
    perCustomerLimit?: number | null;
    status?: EventPromotionStatusEnum;
  };
};

export type EventPromotionValidationResponse = {
  promotionId: string;
  code: string;
  subtotal: number;
  discountAmount: number;
  total: number;
  currency: string;
};

export type EventPromotionAnalytics = {
  summary: {
    redemptions: number;
    grossSubtotal: number;
    discountAmount: number;
    netRevenue: number;
  };
  byPromotion: Array<{
    _id: { promotionId: string; code: string | null };
    redemptions: number;
    discountAmount: number;
    netRevenue: number;
  }>;
};
