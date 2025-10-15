import { z } from "zod";
import { passwordSchema } from "./password";

const loginFormSchema = z.object({
  email: z
    .string()
    .nonempty({
      message: "Please enter email address.",
    })
    .email({
      message: "Please enter a valid email address.",
    }),
  password: passwordSchema,
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export { loginFormSchema, type LoginFormValues };
