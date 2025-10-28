import { z } from "zod";
import { passwordSchema } from "./password";

const loginFormSchema = z.object({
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
  password: passwordSchema,
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export { loginFormSchema, type LoginFormValues };
