import { BookingPayment, BookingWorkflow } from "./shared.js";

export enum TravelTypeEnum {
  ONE_WAY = "ONE_WAY",
  RETURN = "RETURN",
  MULTI_CITY = "MULTI_CITY",
}

export enum TicketCategoryEnum {
  ECONOMY = "ECONOMY",
  PREMIUM_ECONOMY = "PREMIUM_ECONOMY",
  BUSINESS_CLASS = "BUSINESS_CLASS",
  FIRST_CLASS = "FIRST_CLASS",
}

export type TravelPassengerGroup = {
  adults: string[];
  children: string[];
  infants: string[];
};

export type TravelFlightSegment = {
  ticketCategory: TicketCategoryEnum;
  departureLocation: string;
  destinationLocation: string;
  departureDate: string;
  passengers: TravelPassengerGroup | null;
};

export type TravelFlightSegmentModified = Omit<
  TravelFlightSegment,
  "ticketCategory"
> & {
  ticketCategory: string;
};

export type TravelFlightBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  travelType: TravelTypeEnum;
  segments: TravelFlightSegment[];
  returnDate: string | null;
  deal: {
    id: string;
    airlines: string;
    departureDate: string;
    returnDate: string | null;
    price: number;
  } | null;
  notes: string | null;
  hasAgreed: boolean;
  workflow: BookingWorkflow;
  payment: BookingPayment;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TravelFlightBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  travelType: string;
  segments: TravelFlightSegmentModified[];
  returnDate?: string;
  dealId?: string;
  notes?: string;
  hasAgreed: boolean;
};

export type TravelPackageBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  packageName: string;
  duration: number;
  destinationLocation: string;
  departureDate: string;
  passengers: TravelPassengerGroup | null;
  includeAirportPickup: boolean;
  includeHotelBooking: boolean;
  notes: string | null;
  hasAgreed: boolean;
  workflow: BookingWorkflow;
  payment: BookingPayment;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TravelPackageBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  packageName: string;
  duration: number;
  destinationLocation: string;
  departureDate: string;
  passengers: TravelPassengerGroup;
  includeAirportPickup: boolean;
  includeHotelBooking: boolean;
  notes?: string;
  hasAgreed: boolean;
};

export type TravelPackageItinerary = {
  day: number;
  title: string;
  activities: string[];
};

export type TravelPackagePricing = {
  hotelOption: string;
  area: string;
  roomType: string;
  prices: Record<string, number>;
};

export type TravelPackage = {
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  duration: number;
  cover: string;
  overview: string[];
  itineraries: TravelPackageItinerary[];
  includedServices: string[];
  excludedServices: string[];
  galleryImages: string[];
  pricing: TravelPackagePricing[];
  minimunPerson: number;
  terms: string[];
  notes: string[];
  visaRequirements: string[];
  isHighlighted: boolean;
  relatedPackages: string[];
};

export type TravelAirportOption = {
  name: string;
  location: string;
  code: string;
  isHighlighted: boolean;
};

export enum TravelFlightDealStatusEnum {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export type TravelFlightDeal = {
  id: string;
  airlines: string;
  travelType: string;
  ticketCategory: string;
  departureLocation: string;
  destinationLocation: string;
  departureDate: string;
  returnDate: string;
  price: number;
  cover: string;
  status: string;
  order: number;
  targetForm: string;
  createdAt: string;
  updatedAt: string;
};

export type TravelFlightDealCreatePayload = {
  airlines: string;
  travelType: string;
  ticketCategory: string;
  departureLocation: string;
  destinationLocation: string;
  departureDate: string;
  returnDate?: string;
  price: number;
  cover: string;
  order: number;
  targetForm: string;
};

export type TravelFlightDealUpdatePayload = {
  id: string;
  body: TravelFlightDealCreatePayload;
};

export type TravelFlightDealChangeStatusPayload = {
  id: string;
  body: {
    status: string;
  };
};
