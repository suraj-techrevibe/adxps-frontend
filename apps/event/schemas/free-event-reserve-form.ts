import { z } from "zod";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

export const freeEventReserveFormSchema = z.object({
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
});

export type FreeEventReserveFormValues = z.infer<
  typeof freeEventReserveFormSchema
>;
