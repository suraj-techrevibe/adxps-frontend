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

export const taxReturnFormSchema = z.object({
  title: z.string(),
  firstName: z.string(),
  middleName: z.string(),
  lastName: z.string(),
  dateOfBirth: z.date().nullable(),
  gender: z.string(),
  phone: z.string(),
  email: z.string().email(),
  address: z.object({
    streetAddress: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
  }),
  employment: z.object({
    taxFileNumber: z.string(),
    numberOfJobsOnTax: z.string(),
    receivesIncomeOnABN: z.string(),
    abnIncome: z.string().optional(),
  }),
  bank: z.object({
    accountHolderName: z.string(),
    bsbNumber: z.string(),
    accountNumber: z.string(),
    bankName: z.string(),
  }),
  identificationDocs: z.object({
    files: z.array(z.instanceof(File)),
    url: z.string(),
  }),
  paymentDocs: z.object({
    files: z.array(z.instanceof(File)),
    url: z.string(),
  }),
});

export type TaxReturnFormValues = z.infer<typeof taxReturnFormSchema>;
