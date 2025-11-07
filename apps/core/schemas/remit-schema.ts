import { z } from "zod";

export const remitCurrencyConvertorFormSchema = z.object({
  sourceCurrency: z.string().nonempty({
    message: "Please select a currency.",
  }),
  destinationCurrency: z.string().nonempty({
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
