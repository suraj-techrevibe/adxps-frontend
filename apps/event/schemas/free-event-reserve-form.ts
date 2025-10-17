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
      .email({
        message: "Please enter a valid email.",
      }),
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
