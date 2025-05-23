import { z } from "zod";

export const taxCalulatorFormSchema = z.object({
  grossAnnualIncome: z
    .string()
    .min(1, {
      message: "Please enter an amount.",
    })
    .refine(
      (value) => {
        const amount = Number(value);
        return amount >= 0;
      },
      {
        message: "Amout must not be less than 0.",
      }
    ),
  totalTaxWithheld: z
    .string()
    .min(1, {
      message: "Please enter an amount.",
    })
    .refine(
      (value) => {
        const amount = Number(value);
        return amount >= 0;
      },
      {
        message: "Amout must not be less than 0.",
      }
    ),
  businessIncome: z.string().refine(
    (value) => {
      if (value.length > 0) {
        const amount = Number(value);
        return amount >= 0;
      }
      return true;
    },
    {
      message: "Amout must not be less than 0.",
    }
  ),
  totalDeduction: z.string().refine(
    (value) => {
      if (value.length > 0) {
        const amount = Number(value);
        return amount >= 0;
      }
      return true;
    },
    {
      message: "Amout must not be less than 0.",
    }
  ),
  reportableEmployerSuperContribution: z.string().refine(
    (value) => {
      if (value.length > 0) {
        const amount = Number(value);
        return amount >= 0;
      }
      return true;
    },
    {
      message: "Amout must not be less than 0.",
    }
  ),
  otherIncome: z.string().refine(
    (value) => {
      if (value.length > 0) {
        const amount = Number(value);
        return amount >= 0;
      }
      return true;
    },
    {
      message: "Amout must not be less than 0.",
    }
  ),
});

export type TaxCalulatorFormValues = z.infer<typeof taxCalulatorFormSchema>;
