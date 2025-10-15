import { z } from "zod";

const passwordSchema = z
  .string()
  .nonempty({
    message: "Please enter password.",
  })
  .regex(/^.{8,20}$/, {
    message: "Please ensure the password is between 8 and 20 characters long.",
  })
  .regex(/(?=.*[A-Z])/, {
    message: "Please include at least one uppercase letter.",
  })
  .regex(/(?=.*[a-z])/, {
    message: "Please include at least one lowercase letter.",
  })
  .regex(/(?=.*\d)/, {
    message: "Please include at least one numeric digit.",
  })
  .regex(/[$&+,:;=?@#|'<>.^*()%!-]/, {
    message: "Please include at least one special character.",
  });

export { passwordSchema };
