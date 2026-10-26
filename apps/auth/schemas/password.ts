import { z } from "zod";
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_SPECIAL_CHARACTER_REGEX,
} from "@workspace/types/password";

const passwordSchema = z
  .string()
  .nonempty({
    message: "Please enter password.",
  })
  .min(PASSWORD_MIN_LENGTH, {
    message: "Please ensure the password is between 8 and 20 characters long.",
  })
  .max(PASSWORD_MAX_LENGTH, {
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
  .regex(PASSWORD_SPECIAL_CHARACTER_REGEX, {
    message: "Please include at least one special character.",
  });

export { passwordSchema };
