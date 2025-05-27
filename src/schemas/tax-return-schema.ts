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
  address: z.object({
    streetAddress: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
  }),
  phone: z.string(),
  email: z.string().email(),
  visaStatus: z.string(),
  hasMedicare: z.string(),
  workPosition: z.string(),
  taxFileNumber: z.string(),
  numberOfJobsOnTax: z.string(),
  abn: z.object({
    hasIncomeOnABN: z.string(),
    abnNumber: z.string(),
    incomeOnABN: z.string(),
    totalClaimableExpenses: z.string(),
  }),
  shareMarket: z.object({
    hasShareMarketTrade: z.string(),
    incomeOnShareMarket: z.string(),
  }),
  spouse: z.object({
    hasSpouseForFullYear: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    dateOfBirth: z.date().nullable(),
    numberOfChildren: z.string(),
    taxFileNumber: z.string(),
    hasResidency: z.string(),
    taxableIncome: z.string(),
  }),
  bank: z.object({
    accountHolderName: z.string(),
    bsbNumber: z.string(),
    accountNumber: z.string(),
    bankName: z.string(),
  }),
  identificationDoc: z.object({
    files: z.array(z.instanceof(File)),
    url: z.string(),
  }),
  paymentDoc: z.object({
    files: z.array(z.instanceof(File)),
    url: z.string(),
  }),
  notes: z.string().optional(),
  hasAgreed: z.boolean(),
});

export type TaxReturnFormValues = z.infer<typeof taxReturnFormSchema>;

export type TaxReturnCreatePayload = {
  title: string;
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  address: {
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
  };
  phone: string;
  email: string;
  visaStatus: string;
  hasMedicare: boolean | null;
  workPosition: string;
  taxFileNumber: number;
  numberOfJobsOnTax: number;
  abn: {
    hasIncomeOnABN: boolean;
    abnNumber: number | null;
    incomeOnABN: number | null;
    totalClaimableExpenses: number | null;
  };
  shareMarket: {
    hasShareMarketTrade: boolean;
    incomeOnShareMarket: number;
  };
  spouse: {
    hasSpouseForFullYear: boolean;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    numberOfChildren: number;
    taxFileNumber: number;
    hasResidency: boolean;
    taxableIncome: string;
  };
  bank: {
    accountHolderName: string;
    bsbNumber: number;
    accountNumber: number;
    bankName: string;
  };
  identificationDoc: string;
  paymentDoc: string;
  notes: string;
  hasAgreed: boolean;
};
