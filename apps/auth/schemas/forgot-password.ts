import { z } from "zod";

const forgotPasswordFormSchema = z.object({
  email: z
    .string()
    .nonempty({
      message: "Please enter your email address.",
    })
    .email({
      message: "Please enter a valid email address.",
    }),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordFormSchema>;

export { forgotPasswordFormSchema, type ForgotPasswordFormValues };
