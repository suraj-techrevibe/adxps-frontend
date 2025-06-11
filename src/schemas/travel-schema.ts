import { m } from "motion/react";
import { z } from "zod";

export enum TravelTypeEnum {
  ONE_WAY = "ONE_WAY",
  TWO_WAY = "TWO_WAY",
}

export enum TicketCategoryEnum {
  ECONOMY = "ECONOMY",
  PREMIUM_ECONOMY = "PREMIUM_ECONOMY",
  BUSINESS_CLASS = "BUSINESS_CLASS",
  FIRST_CLASS = "FIRST_CLASS",
}

export const travelHeroFormSchema = z.object({
  travelType: z.string().nonempty(),
  passengers: z.object({
    adults: z.number().min(1),
    children: z.number().min(0),
    infants: z.number().min(0),
  }),
  ticketCategory: z.string().nonempty(),
  departureLocation: z.string().nonempty(),
  destinationLocation: z.string().nonempty(),
  date: z.object({
    from: z.date(),
    to: z.date().optional(),
  }),
});

export type TravelHeroFormValues = z.infer<typeof travelHeroFormSchema>;

export const flightBookingFormSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string(),
  email: z.string(),
  travelType: z.string(),
  ticketCategory: z.string(),
  departureLocation: z.string(),
  destinationLocation: z.string(),
  departureDate: z.date().nullable(),
  returnDate: z.date().nullable(),
  passengers: z.object({
    adults: z
      .object({
        fullName: z.string(),
      })
      .array(),
    children: z
      .object({
        fullName: z.string(),
      })
      .array(),
    infants: z
      .object({
        fullName: z.string(),
      })
      .array(),
  }),
  notes: z.string(),
  hasAgreed: z.boolean(),
});

export type FlightBookingFormValues = z.infer<typeof flightBookingFormSchema>;
