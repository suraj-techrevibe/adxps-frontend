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
    adult: z.number().min(1),
    children: z.number().min(0),
    infant: z.number().min(0),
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
