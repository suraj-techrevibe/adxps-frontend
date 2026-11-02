import { z } from "zod";

import { passwordSchema } from "./password";
import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

const signupFormSchema = z
  .object({
    name: z
      .string()
      .nonempty({
        message: "Please enter name.",
      })
      .min(2, {
        message: "Please ensure the name contains a minimum of two characters.",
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
    phone: z
      .string()
      .nonempty({
        message: "Please enter phone number.",
      })
      .refine((value) => isValidPhoneNumber(value), {
        message: "Please enter a valid phone number.",
      }),
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .superRefine((values, ctx) => {
    if (values.password !== values.confirmPassword) {
      return ctx.addIssue({
        code: "custom",
        message: "Please ensure the passwords match exactly.",
        path: ["confirmPassword"],
      });
    }
  });

type SignupFormValues = z.infer<typeof signupFormSchema>;

export { signupFormSchema, type SignupFormValues };
