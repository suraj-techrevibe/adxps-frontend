import { z } from "zod";

const taxCalulatorFormSchema = z.object({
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
        message: "Amount must not be less than 0.",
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
  medicareExempt: z.boolean(),
});

type TaxCalulatorFormValues = z.infer<typeof taxCalulatorFormSchema>;

export { taxCalulatorFormSchema, type TaxCalulatorFormValues };
