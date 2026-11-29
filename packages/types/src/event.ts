import { User } from "./user.js";
import { EventManagementUser } from "./event-rbac.js";
export * from "./event-promotion.js";
export * from "./event-rbac.js";

export enum EventCategoryEnum {
  Music = "Music",
  Sports = "Sports",
  Food = "Food",
  Arts = "Art",
  Business = "Business",
  Community = "Community",
  Health = "Health",
  Tech = "Tech",
  Other = "Other",
}

export type EventVenue = {
  name: string;
  streetAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  coordinates: {
    lat: number;
    lng: number;
  } | null;
};

export type EventScheduleOccurence = {
  start: string;
  end: string;
  entry: string;
};

export type EventSchedule = {
  occurrences: EventScheduleOccurence[];
  timezone: string;
};

export type EventTicket = {
  variant: string;
  price: number;
  bookingFee: number;
  isLimited: boolean;
  total: number;
  sold: number;
};

export type EventGuest = {
  name: string;
  role: string;
  phone?: string;
  avatar?: string;
};

export type EventPartnerCommunity = EventGuest;

export type EventOrganizer = {
  name: string;
  email: string;
  avatar?: string;
};

export enum EventStatusEnum {
  DRAFT = "DRAFT",
  PENDING_REVIEW = "PENDING_REVIEW",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export type EventInfo = {
  id: string;
  slug: string;
  title: string;
  description: string;
  categories: EventCategoryEnum[];
  cover: string;
  images: string[];
  venue: EventVenue;
  schedule: EventSchedule;
  isFree: boolean;
  currency: string | null;
  tickets: EventTicket[];
  guests: EventGuest[];
  partnersAndCommunities: EventPartnerCommunity[];
  organizer: EventOrganizer;
  policy: string | null;
  minimumAge: number | null;
  isTransferable: boolean;
  tags: string[];
  isExternalEvent: boolean;
  redirectLink: string | null;
  hightlightText: string | null;
  isFeatured: boolean;
  isEOM: boolean;
  status: EventStatusEnum;
  managementUsers: EventManagementUser[];
  relatedEvents?: EventInfo[];
  allowCustomPrice: boolean;
  customPriceAmounts: number[];
  customPriceNote?: string;
  platformFeePercent: number;
  createdAt: string;
  updatedAt: string;
};

export type EventCreatePayload = {
  title: string;
  description: string;
  categories: string[];
  cover: string;
  images: string[];
  venue: EventVenue;
  schedule: EventSchedule;
  isFree: boolean;
  currency?: string | null;
  tickets?: Omit<EventTicket, "sold">[];
  partnersAndCommunities: EventPartnerCommunity[];
  organizer: EventOrganizer;
  policy: string | null;
  minimumAge?: number | null;
  isTransferable?: boolean | null;
  tags?: string[];
  isExternalEvent: boolean;
  redirectLink?: string | null;
  hightlightText?: string | null;
  allowCustomPrice?: boolean;
  customPriceAmounts?: number[];
  customPriceNote?: string;
  platformFeePercent?: number;
};

export type EventUpdatePayload = {
  id: string;
  body: EventCreatePayload;
};

export type EventChangeStatusPayload = {
  id: string;
  body: {
    status: EventStatusEnum;
  };
};

export type EventFeaturePayload = {
  id: string;
  body: {
    isFeatured: boolean;
  };
};

export type EventEOMPayload = {
  id: string;
  body: {
    isEOM: boolean;
  };
};

export type EventTicketsCheckoutPayload = {
  slug: string;
  body: {
    promoCode?: string;
    tickets: Array<{
      variant: string;
      quantity: number;
    }>;
  };
};

export type EventTicketsCheckoutResponse = {
  url: string;
};

export type ReserveFreeEventPayload = {
  slug: string;
  body: {
    ticketVariant: string;
    customer: {
      name: string;
      email: string;
      phone: string;
    };
  };
};

export enum EventBookingTicketStatusEnum {
  VALID = "VALID",
  CHECKED_IN = "CHECKED_IN",
  REFUNDED = "REFUNDED",
  CANCELLED = "CANCELLED",
}

export enum EventBookingPaymentStatusEnum {
  PENDING = "PENDING",
  PAID = "PAID",
  FAILED = "FAILED",
}

export type EventBookingTicket = {
  id: string;
  variant: string;
  price: number;
  status: EventBookingTicketStatusEnum;
};

export type EventBooking = {
  id: string;
  referenceNumber: string;
  eventId: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  currency: string | null;
  totalAmount: number;
  subtotalAmount?: number;
  discountAmount?: number;
  promotionId?: string | null;
  promotionCode?: string | null;
  totalBookingFee: number;
  grossAmount: number;
  stripeProcessingFee: number;
  gstAmount: number;
  platformFeePercent: number;
  platformFeeAmount: number;
  netAmount: number;
  tickets: EventBookingTicket[];
  payment: {
    method: string;
    status: EventBookingPaymentStatusEnum;
  };
  sessionId: string | null;
  paymentIntentId: string | null;
  expiredAt: string;
  userId: string | User | null;
  isAdminBooking: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PublicTicketResponse = {
  booking: {
    id: string;
    referenceNumber: string;
    customerName: string;
    currency: string | null;
    totalAmount: number;
    tickets: Array<{
      id: string;
      variant: string;
      price: number;
      status: EventBookingTicketStatusEnum;
      qrUrl: string;
    }>;
  };
  event: {
    title: string;
    cover: string;
    venue: EventInfo["venue"];
    schedule: EventInfo["schedule"];
    organizer: EventInfo["organizer"];
  };
};

export type EventBookingChangePaymentPayload = {
  id: string;
  body: {
    status?: string;
    method?: string;
  };
};

export type EventTicketChangeStatusPayload = {
  id: string;
  body: {
    status: string;
  };
};

export type EventTicketVerifyPayload = {
  ticketId: string;
};

export type EventBookingCreatePayload = {
  eventId: string;
  body: {
    tickets: {
      variant: string;
      quantity: number;
    }[];
    customer: {
      name: string;
      email: string;
      phone: string;
    };
    paymentMethod: string;
  };
};

export enum EventBookingPaymentMethodEnum {
  CARD = "CARD",
  CASH = "CASH",
  FREE = "FREE",
}

export type EventGalleryImage = {
  id: string;
  url: string;
  rank: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type EventGalleryImageAddPayload = {
  url: string;
  rank?: number;
  isActive?: boolean;
};

export type EventGalleryImageUpdatePayload = {
  id: string;
  body: {
    url?: string;
    isActive?: boolean;
  };
};

export type EventGalleryImageReorderPayload = {
  id: string;
  body: {
    rank: number;
  };
};

export type EventGalleryImagesReorderPayload = {
  ids: string[];
};

export type CustomPriceCheckoutPayload = {
  slug: string;
  body: {
    amount: number;
    currency: string;
    donor?: {
      name?: string;
      email?: string;
      phone?: string;
    };
    ticketVariant: string;
  };
};

export type CustomPriceCheckoutResponse = {
  url?: string;
};
