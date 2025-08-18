import { z } from "zod";

export const remitCurrencyFormSchema = z
  .object({
    code: z
      .string()
      .nonempty({
        message: "Please enter currency code.",
      })
      .trim()
      .length(3, {
        message: "Currency code must be of 3 characters long.",
      }),
    rate: z
      .string()
      .nonempty({
        message: "Please enter currency rate.",
      })
      .refine((value) => Number(value) > 0, {
        message: "Rate must be greater than 0.",
      }),
    countryCode: z
      .string()
      .nonempty({
        message: "Please enter country code.",
      })
      .trim()
      .length(2, {
        message: "Country code must be of 2 characters long.",
      }),
    isBaseCurrency: z.boolean(),
    isConversionRestricted: z.boolean(),
    allowedTargetCurrencies: z.array(z.string()),
  })
  .superRefine((values, ctx) => {
    if (values.isBaseCurrency) {
      if (Number(values.rate) !== 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["rate"],
          message:
            "Please set the rate to 1, as this currency serves as the base currency.",
        });
      }
    }
  });

export type RemitCurrencyFormValues = z.infer<typeof remitCurrencyFormSchema>;
