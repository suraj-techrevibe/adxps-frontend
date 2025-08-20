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
    fee: z
      .string()
      .nonempty({
        message: "Please enter fee.",
      })
      .refine((value) => Number(value) >= 0, {
        message: "Fee must not be less than 0.",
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

export const remitCurrencyConvertorFormSchema = z.object({
  from: z.string().nonempty({
    message: "Please select a currency.",
  }),
  to: z.string().nonempty({
    message: "Please select a currency.",
  }),
  amount: z
    .string()
    .nonempty({
      message: "Please enter amount.",
    })
    .refine((value) => Number(value) >= 0, {
      message: "Amount must not be less than 0.",
    }),
});

export type RemitCurrencyConvertorFormValues = z.infer<
  typeof remitCurrencyConvertorFormSchema
>;
