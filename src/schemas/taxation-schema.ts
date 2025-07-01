import { z } from "zod";

import { assetSchema } from "./asset-schema";
import { GenderEnum, SalutationEnum, VisaStatusEnum } from "./shared-schema";
import { differenceInYears } from "date-fns";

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

export const taxFilingFormSchema = z
  .object({
    title: z.string().nonempty({
      message: "Please select an option.",
    }),
    firstName: z
      .string()
      .nonempty({
        message: "Please enter first name.",
      })
      .min(2, {
        message: "First name must be at least 2 characters long.",
      }),
    middleName: z.string(),
    lastName: z
      .string()
      .nonempty({
        message: "Please enter last name.",
      })
      .min(2, {
        message: "Last name must be at least 2 characters long.",
      }),
    dateOfBirth: z.date().nullable(),
    gender: z.string().nonempty({
      message: "Please select an option.",
    }),
    address: z.object({
      streetAddress: z
        .string()
        .nonempty({
          message: "Please enter street address.",
        })
        .min(2, {
          message: "Street address must be at least 2 characters long.",
        }),
      city: z
        .string()
        .nonempty({
          message: "Please enter city.",
        })
        .min(2, {
          message: "City must be at least 2 characters long.",
        }),
      state: z.string().nonempty({
        message: "Please select a state.",
      }),
      postalCode: z
        .string()
        .nonempty({
          message: "Please enter postal code.",
        })
        .regex(/^\d{4}$/, {
          message: "Please enter a valid postal code.",
        }),
    }),
    phone: z
      .string()
      .nonempty({
        message: "Please enter phone number.",
      })
      .regex(/^(?:\+?61|0)4\d{8}$/, {
        message: "Please enter a valid phone number.",
      }),
    email: z
      .string()
      .nonempty({
        message: "Please enter email address.",
      })
      .email({
        message: "Please enter a valid email address.",
      }),
    visaStatus: z.string().nonempty({
      message: "Please select an option.",
    }),
    hasMedicare: z.string().optional(),
    workPosition: z
      .string()
      .nonempty({
        message: "Please enter work position.",
      })
      .min(2, {
        message: "Work position must be at least 2 characters long.",
      }),
    taxFileNumber: z
      .string()
      .nonempty({
        message: "Please enter tax file number.",
      })
      .length(9, {
        message: "Tax file number must be 9 characters long.",
      }),
    numberOfJobsOnTax: z.string().nonempty({
      message: "Please enter number of jobs on tax.",
    }),
    abn: z.object({
      hasIncomeOnABN: z.string().nonempty({
        message: "Please select an option.",
      }),
      abnNumber: z.string(),
      incomeOnABN: z.string(),
      totalClaimableExpenses: z.string(),
    }),
    shareMarket: z.object({
      hasShareMarketTrade: z.string().nonempty({
        message: "Please select an option.",
      }),
      incomeOnShareMarket: z.string(),
    }),
    spouse: z.object({
      hasSpouseForFullYear: z.string().nonempty({
        message: "Please select an option.",
      }),
      firstName: z.string(),
      lastName: z.string(),
      dateOfBirth: z.date().nullable(),
      numberOfChildren: z.string(),
      taxFileNumber: z.string(),
      hasResidency: z.string(),
      taxableIncome: z.string(),
    }),
    bank: z.object({
      accountHolderName: z
        .string()
        .nonempty({
          message: "Please enter account holder name.",
        })
        .min(2, {
          message: "Account holder name must be at least 2 characters long.",
        }),
      bsbNumber: z.string().nonempty({
        message: "Please enter BSB number.",
      }),
      accountNumber: z.string().nonempty({
        message: "Please enter account number.",
      }),
      bankName: z
        .string()
        .nonempty({
          message: "Please enter bank name.",
        })
        .min(2, {
          message: "Bank name must be at least 2 characters long.",
        }),
    }),
    identificationDoc: z.object({
      files: z.array(z.instanceof(File)),
      asset: assetSchema.optional(),
    }),
    paymentDoc: z.object({
      files: z.array(z.instanceof(File)),
      asset: assetSchema.optional(),
    }),
    notes: z.string().optional(),
    hasAgreed: z.boolean().refine((value) => value, {
      message: "Please provide your consent to proceed.",
    }),
  })
  .superRefine((values, ctx) => {
    if (!values.dateOfBirth) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a date.",
        path: ["dateOfBirth"],
      });
    } else if (differenceInYears(new Date(), values.dateOfBirth) < 18) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "You must be at least 18 years old.",
        path: ["dateOfBirth"],
      });
    }

    if (
      [VisaStatusEnum.Citizen, VisaStatusEnum.PermanentResident].includes(
        values.visaStatus as VisaStatusEnum
      )
    ) {
      if (!values.hasMedicare) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please select an option.",
          path: ["hasMedicare"],
        });
      }
    }

    if (values.abn?.hasIncomeOnABN === "yes") {
      if (!values.abn.abnNumber) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter abn.",
          path: ["abn", "abnNumber"],
        });
      } else if (values.abn.abnNumber.length !== 11) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "ABN must be 11 characters long.",
          path: ["abn", "abnNumber"],
        });
      }

      if (!values.abn.incomeOnABN) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter income.",
          path: ["abn", "incomeOnABN"],
        });
      }
    }

    if (values.shareMarket?.hasShareMarketTrade === "yes") {
      if (!values.shareMarket.incomeOnShareMarket) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter income.",
          path: ["shareMarket", "incomeOnShareMarket"],
        });
      }
    }

    if (values.spouse?.hasSpouseForFullYear === "yes") {
      if (values.spouse.firstName.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter first name.",
          path: ["spouse", "firstName"],
        });
      } else if (values.spouse.firstName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "First name must be at least 2 characters long.",
          path: ["spouse", "firstName"],
        });
      }

      if (values.spouse.lastName.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter last name.",
          path: ["spouse", "lastName"],
        });
      } else if (values.spouse.lastName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Last name must be at least 2 characters long.",
          path: ["spouse", "lastName"],
        });
      }

      if (!values.spouse.dateOfBirth) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please select a date.",
          path: ["spouse", "dateOfBirth"],
        });
      }

      if (!values.spouse.dateOfBirth) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please select a date.",
          path: ["spouse", "dateOfBirth"],
        });
      }

      if (values.spouse.numberOfChildren.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter number of children.",
          path: ["spouse", "numberOfChildren"],
        });
      }

      if (values.spouse.taxFileNumber.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter tax file number.",
          path: ["spouse", "taxFileNumber"],
        });
      } else if (values.spouse.taxFileNumber.length !== 9) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Tax file number must be 9 characters long.",
          path: ["spouse", "taxFileNumber"],
        });
      }

      if (values.spouse.hasResidency.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please select an option.",
          path: ["spouse", "hasResidency"],
        });
      }

      if (values.spouse.taxableIncome.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter amount.",
          path: ["spouse", "taxableIncome"],
        });
      }
    }

    if (!values.identificationDoc?.asset) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please upload document.",
        path: ["identificationDoc", "files"],
      });
    }

    if (!values.paymentDoc?.asset) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please upload document.",
        path: ["paymentDoc", "files"],
      });
    }
  });

export type TaxFilingFormValues = z.infer<typeof taxFilingFormSchema>;

export type TaxFiling = {
  title: SalutationEnum;
  firstName: string;
  middleName: string | null;
  lastName: string;
  dateOfBirth: string;
  gender: GenderEnum;
  address: {
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
  };
  phone: string;
  email: string;
  visaStatus: VisaStatusEnum;
  hasMedicare: boolean | null;
  workPosition: string;
  taxFileNumber: string;
  numberOfJobsOnTax: number;
  abn: {
    hasIncomeOnABN: boolean;
    abnNumber: string | null;
    incomeOnABN: number | null;
    totalClaimableExpenses: number | null;
  };
  shareMarket: {
    hasShareMarketTrade: boolean;
    incomeOnShareMarket: number | null;
  };
  spouse: {
    hasSpouseForFullYear: boolean;
    firstName: string | null;
    lastName: string | null;
    dateOfBirth: string | null;
    numberOfChildren: number | null;
    taxFileNumber: string | null;
    hasResidency: boolean | null;
    taxableIncome: number | null;
  };
  bank: {
    accountHolderName: string;
    bsbNumber: string;
    accountNumber: string;
    bankName: string;
  };
  identificationDoc: string;
  paymentDoc: string;
  notes: string | null;
  hasAgreed: boolean;
  referenceNumber: string;
};

export type TaxFilingCreatePayload = {
  title: string;
  firstName: string;
  middleName?: string;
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
  hasMedicare?: boolean;
  workPosition: string;
  taxFileNumber: string;
  numberOfJobsOnTax: number;
  abn: {
    hasIncomeOnABN: boolean;
    abnNumber?: string;
    incomeOnABN?: number;
    totalClaimableExpenses?: number;
  };
  shareMarket: {
    hasShareMarketTrade: boolean;
    incomeOnShareMarket?: number;
  };
  spouse: {
    hasSpouseForFullYear: boolean;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    numberOfChildren?: number;
    taxFileNumber?: string;
    hasResidency?: boolean;
    taxableIncome?: number;
  };
  bank: {
    accountHolderName: string;
    bsbNumber: string;
    accountNumber: string;
    bankName: string;
  };
  identificationDoc: string;
  paymentDoc: string;
  notes?: string;
  hasAgreed: boolean;
};

export const taxExpertBookingFormSchema = z.object({
  firstName: z
    .string()
    .nonempty({
      message: "Please enter first name.",
    })
    .min(2, {
      message: "First name must be at least 2 characters long.",
    }),
  lastName: z
    .string()
    .nonempty({
      message: "Please enter last name.",
    })
    .min(2, {
      message: "Last name must be at least 2 characters long.",
    }),
  phone: z
    .string()
    .nonempty({
      message: "Please enter phone number.",
    })
    .regex(/^(?:\+?61|0)4\d{8}$/, {
      message: "Please enter a valid phone number.",
    }),
  email: z
    .string()
    .nonempty({
      message: "Please enter email address.",
    })
    .email({
      message: "Please enter a valid email address.",
    }),
  city: z
    .string()
    .nonempty({
      message: "Please enter city.",
    })
    .min(2, {
      message: "City must be at least 2 characters long.",
    }),
  state: z.string().nonempty({
    message: "Please select a state.",
  }),
  notes: z.string().optional(),
  hasAgreed: z.boolean().refine((value) => value, {
    message: "Please provide your consent to proceed.",
  }),
});

export type TaxExpertBookingFormValues = z.infer<
  typeof taxExpertBookingFormSchema
>;

export type TaxExpertBooking = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  notes: string | null;
  hasAgreed: boolean;
  referenceNumber: string;
};

export type TaxExpertBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  notes?: string;
  hasAgreed: boolean;
};
