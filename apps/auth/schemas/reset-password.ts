import { z } from "zod";

import { passwordSchema } from "./password";

const resetPasswordFormSchema = z
  .object({
    code: z
      .string()
      .nonempty({
        message: "Please enter the verification code.",
      })
      .length(6, {
        message: "Verification code must be 6 characters long.",
      }),
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .superRefine((values, ctx) => {
    if (values.password !== values.confirmPassword) {
      return ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please ensure the passwords match exactly.",
        path: ["confirmPassword"],
      });
    }
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>;

export { resetPasswordFormSchema, type ResetPasswordFormValues };
