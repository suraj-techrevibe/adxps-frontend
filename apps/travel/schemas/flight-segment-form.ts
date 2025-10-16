import { z } from "zod";

import { passengerFormSchema } from "@/schemas/passenger-form";

const flightSegmentFormSchema = z
  .object({
    ticketCategory: z.string().nonempty({
      message: "Please select an option.",
    }),
    departureLocation: z.string().nonempty({
      message: "Please select a location.",
    }),
    destinationLocation: z.string().nonempty({
      message: "Please select a location.",
    }),
    departureDate: z.date().nullable(),
    passengers: passengerFormSchema,
  })
  .superRefine((values, ctx) => {
    if (values.departureLocation === values.destinationLocation) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a different location.",
        path: ["destinationLocation"],
      });
    }

    if (!values.departureDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a date.",
        path: ["departureDate"],
      });
    }
  });

type FlightSegmentFormValues = z.infer<typeof flightSegmentFormSchema>;

export { flightSegmentFormSchema, type FlightSegmentFormValues };
