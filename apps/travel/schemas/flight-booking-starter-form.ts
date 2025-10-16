import { z } from "zod";

import { TravelTypeEnum } from "@workspace/types/travel";

export const flightBookingStarterFormSchema = z
  .object({
    travelType: z.string().nonempty(),
    passengers: z.object({
      adults: z.number().min(1),
      children: z.number().min(0),
      infants: z.number().min(0),
    }),
    ticketCategory: z.string().nonempty(),
    departureLocation: z.string().nonempty({
      message: "Please select location.",
    }),
    destinationLocation: z.string().nonempty({
      message: "Please select location",
    }),
    date: z.object({
      from: z.date().nullable(),
      to: z.date().nullable().optional(),
    }),
  })
  .superRefine((values, ctx) => {
    if (values.departureLocation === values.destinationLocation) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a different location.",
        path: ["destinationLocation"],
      });
    }

    if (!values.date.from) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select departure date.",
        path: ["date"],
      });
    }

    if (values.travelType === TravelTypeEnum.RETURN && !values.date.to) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select return date.",
        path: ["date"],
      });
    }
  });

export type FlightBookingStarterFormValues = z.infer<
  typeof flightBookingStarterFormSchema
>;
