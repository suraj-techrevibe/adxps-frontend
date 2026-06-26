import { z } from "zod";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

export const freeDonationRegisterFormSchema = z.object({
  ticketVariant: z.string().nonempty({
    error: "Please select an option.",
  }),
  donor: z.object({
    name: z.string().trim().nonempty({
      error: "Please enter full name.",
    }),
    email: z
      .string()
      .trim()
      .nonempty({
        error: "Please enter email address.",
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
        error: "Please enter phone number.",
      })
      .refine((value) => isValidPhoneNumber(value), {
        error: "Please enter a valid phone number.",
      }),
  }),
});

export type FreeDonationRegisterFormValues = z.infer<
  typeof freeDonationRegisterFormSchema
>;
