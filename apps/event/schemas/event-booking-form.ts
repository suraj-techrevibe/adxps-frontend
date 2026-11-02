import { z } from "zod";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

export const eventBookingFormSchema = z.object({
  tickets: z
    .record(z.string(), z.number())
    .refine(
      (value) =>
        Object.values(value).reduce((sum, quantity) => sum + quantity, 0) > 0,
      {
        message: "Please add at least one ticket to proceed.",
      }
    ),
  customer: z.object({
    name: z.string().trim().nonempty({
      message: "Please enter full name.",
    }),
    email: z
      .string()
      .trim()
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
    phone: z
      .string()
      .nonempty({
        message: "Please enter phone number.",
      })
      .refine((value) => isValidPhoneNumber(value), {
        message: "Please enter a valid phone number.",
      }),
  }),
  paymentMethod: z.string().trim().nonempty({
    message: "Please select payment method.",
  }),
});

export type EventBookingFormValues = z.infer<typeof eventBookingFormSchema>;
