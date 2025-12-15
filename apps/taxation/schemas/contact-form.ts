import { z } from "zod";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

const contactFormSchema = z.object({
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
  purpose: z.string().nonempty({
    message: "Please select an option.",
  }),
  notes: z
    .string()
    .nonempty({
      message: "Please enter comments.",
    })
    .min(25, {
      message: "Comments must be at least 25 characters long.",
    }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export { contactFormSchema, type ContactFormValues };
