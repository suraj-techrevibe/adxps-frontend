import { z } from "zod";

const taxExpertBookingFormSchema = z.object({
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
    .regex(/^(?:\+?61|0)4\d{8}$/, {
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
  city: z
    .string()
    .nonempty({
      message: "Please enter city.",
    })
    .min(2, {
      message: "City must be at least 2 characters long.",
    }),
  state: z.string().nonempty({
    message: "Please select a state.",
  }),
  notes: z.string().optional(),
  hasAgreed: z.boolean().refine((value) => value, {
    message: "Please provide your consent to proceed.",
  }),
});

type TaxExpertBookingFormValues = z.infer<typeof taxExpertBookingFormSchema>;

export { taxExpertBookingFormSchema, type TaxExpertBookingFormValues };
