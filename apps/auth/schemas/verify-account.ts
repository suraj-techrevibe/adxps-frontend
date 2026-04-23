import { z } from "zod";

const verifyAccountFormSchema = z.object({
  code: z
    .string()
    .nonempty({
      message: "Please enter the verification code.",
    })
    .length(6, {
      message: "Verification code must be 6 characters long.",
    }),
  referralCode: z
    .string()
    .trim()
    .transform((value) => value.toUpperCase())
    .optional(),
});

type VerifyAccountFormValues = z.infer<typeof verifyAccountFormSchema>;

export { verifyAccountFormSchema, type VerifyAccountFormValues };
