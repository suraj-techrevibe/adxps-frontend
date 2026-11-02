import { z } from "zod";

const forgotPasswordFormSchema = z.object({
  email: z
    .string()
    .nonempty({
      message: "Please enter your email address.",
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
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordFormSchema>;

export { forgotPasswordFormSchema, type ForgotPasswordFormValues };
