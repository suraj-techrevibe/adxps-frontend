import { z } from "zod";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

import { TravelTypeEnum } from "@workspace/types/travel";
import { flightSegmentFormSchema } from "@/schemas/flight-segment-form";

export const flightBookingFormSchema = z
  .object({
    firstName: z
      .string()
      .nonempty({
        message: "Please enter first name.",
      })
      .min(2, {
        message: "First name must be at least 2 characters long.",
      }),
    lastName: z
      .string()
      .nonempty({
        message: "Please enter last name.",
      })
      .min(2, {
        message: "Last name must be at least 2 characters long.",
      }),
    phone: z
      .string()
      .nonempty({
        message: "Please enter phone number.",
      })
      .refine((value) => isValidPhoneNumber(value), {
        message: "Please enter a valid phone number.",
      }),
    email: z
      .string()
      .nonempty({
        message: "Please enter email address.",
      })
      .refine(
        (value) =>
          value.match(
            /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i
          ),
        {
          error: "Please enter a valid email address.",
        }
      ),
    travelType: z.string().nonempty({
      message: "Please select an option.",
    }),
    segments: flightSegmentFormSchema.array().min(1, {
      message: "There must be at least one travel segment.",
    }),
    returnDate: z.date().nullable(),
    notes: z.string().optional(),
    hasAgreed: z.boolean().refine((value) => value, {
      message: "Please provide your consent to proceed.",
    }),
  })
  .superRefine((values, ctx) => {
    if (values.travelType === TravelTypeEnum.RETURN && !values.returnDate) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a date.",
        path: ["returnDate"],
      });
    }
  });

export type FlightBookingFormValues = z.infer<typeof flightBookingFormSchema>;
