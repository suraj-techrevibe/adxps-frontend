import { z } from "zod";

const remitCurrencyFormSchema = z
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
    country: z
      .string()
      .nonempty({
        message: "Please enter country code.",
      })
      .trim()
      .length(2, {
        message: "Country code must be of 2 characters long.",
      }),
    isDefault: z.boolean(),
    isConversionAllowed: z.boolean(),
    conversions: z.array(
      z.object({
        target: z.string().nonempty({
          message: "Please select an option.",
        }),
        rate: z
          .string()
          .nonempty({
            message: "Please enter currency rate.",
          })
          .refine((value) => Number(value) > 0, {
            message: "Rate must be greater than 0.",
          }),
        fee: z
          .string()
          .nonempty({
            message: "Please enter fee.",
          })
          .refine((value) => Number(value) >= 0, {
            message: "Fee must not be less than 0.",
          }),
        defaultAmount: z
          .string()
          .nonempty({
            message: "Please enter default amount.",
          })
          .refine((value) => Number(value) >= 0, {
            message: "Default amount must not be less than 0.",
          }),
        isDefault: z.boolean(),
      })
    ),
  })
  .superRefine((values, ctx) => {
    if (values.isConversionAllowed) {
      if (values.conversions.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please add at least one conversion.",
          path: ["conversions"],
        });
      } else {
        const targetCurrencies = new Set<string>();
        const defaultIndexes: number[] = [];

        values.conversions.forEach((conv, index) => {
          if (targetCurrencies.has(conv.target)) {
            ctx.addIssue({
              code: "custom",
              path: ["conversions", index, "target"],
              message: "Duplicate target currency is not allowed.",
            });
          }
          targetCurrencies.add(conv.target);

          if (conv.isDefault) {
            defaultIndexes.push(index);
          }
        });

        if (defaultIndexes.length > 1) {
          defaultIndexes.forEach((index) => {
            ctx.addIssue({
              code: "custom",
              path: ["conversions", index, "isDefault"],
              message: "Only one conversion can be marked as default.",
            });
          });
        }
      }
    }
  });

type RemitCurrencyFormValues = z.infer<typeof remitCurrencyFormSchema>;

export { remitCurrencyFormSchema, type RemitCurrencyFormValues };
