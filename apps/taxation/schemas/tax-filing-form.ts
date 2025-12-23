import { z } from "zod";
import { differenceInYears } from "date-fns";

import { VisaStatusEnum } from "@workspace/types/shared";

const taxFilingFormSchema = z
  .object({
    title: z.string().nonempty({
      error: "Please select an option.",
    }),
    firstName: z
      .string()
      .nonempty({
        error: "Please enter first name.",
      })
      .min(2, {
        error: "First name must be at least 2 characters long.",
      }),
    middleName: z.string(),
    lastName: z
      .string()
      .nonempty({
        error: "Please enter last name.",
      })
      .min(2, {
        error: "Last name must be at least 2 characters long.",
      }),
    dateOfBirth: z.date().nullable(),
    gender: z.string().nonempty({
      error: "Please select an option.",
    }),
    address: z.object({
      streetAddress: z
        .string()
        .nonempty({
          error: "Please enter street address.",
        })
        .min(2, {
          error: "Street address must be at least 2 characters long.",
        }),
      city: z
        .string()
        .nonempty({
          error: "Please enter city.",
        })
        .min(2, {
          error: "City must be at least 2 characters long.",
        }),
      state: z.string().nonempty({
        error: "Please select a state.",
      }),
      postalCode: z
        .string()
        .nonempty({
          error: "Please enter postal code.",
        })
        .regex(/^\d{4}$/, {
          error: "Please enter a valid postal code.",
        }),
    }),
    phone: z
      .string()
      .nonempty({
        error: "Please enter phone number.",
      })
      .regex(/^(?:\+?61|0)4\d{8}$/, {
        error: "Phone number must be a valid Australian phone number.",
      }),
    email: z
      .string()
      .nonempty({
        error: "Please enter email address.",
      })
      .refine(
        (value) =>
          value.match(
            /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i
          ),
        {
          error: "Please enter a valid email address.",
        }
      ),
    visaStatus: z.string().nonempty({
      error: "Please select an option.",
    }),
    hasMedicare: z.string().optional(),
    workPosition: z
      .string()
      .nonempty({
        error: "Please enter work position.",
      })
      .min(2, {
        error: "Work position must be at least 2 characters long.",
      }),
    taxFileNumber: z
      .string()
      .nonempty({
        error: "Please enter tax file number.",
      })
      .length(9, {
        error: "Tax file number must be 9 characters long.",
      }),
    numberOfJobsOnTax: z.string().nonempty({
      error: "Please enter number of jobs on tax.",
    }),
    abn: z.object({
      hasIncomeOnABN: z.string().nonempty({
        error: "Please select an option.",
      }),
      abnNumber: z.string(),
      incomeOnABN: z.string(),
      totalClaimableExpenses: z.string(),
    }),
    shareMarket: z.object({
      hasShareMarketTrade: z.string().nonempty({
        error: "Please select an option.",
      }),
      incomeOnShareMarket: z.string(),
    }),
    spouse: z.object({
      hasSpouseForFullYear: z.string().nonempty({
        error: "Please select an option.",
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
          error: "Please enter account holder name.",
        })
        .min(2, {
          error: "Account holder name must be at least 2 characters long.",
        }),
      bsbNumber: z.string().nonempty({
        error: "Please enter BSB number.",
      }),
      accountNumber: z.string().nonempty({
        error: "Please enter account number.",
      }),
      bankName: z
        .string()
        .nonempty({
          error: "Please enter bank name.",
        })
        .min(2, {
          error: "Bank name must be at least 2 characters long.",
        }),
    }),
    identificationDoc: z.object({
      files: z.array(z.instanceof(File)),
      asset: z.string().optional(),
    }),
    paymentDoc: z.object({
      files: z.array(z.instanceof(File)),
      asset: z.string().optional(),
    }),
    notes: z.string().optional(),
    hasAgreed: z.boolean().refine((value) => value, {
      error: "Please provide your consent to proceed.",
    }),
  })
  .superRefine((values, ctx) => {
    if (!values.dateOfBirth) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a date.",
        path: ["dateOfBirth"],
      });
    } else if (differenceInYears(new Date(), values.dateOfBirth) < 18) {
      ctx.addIssue({
        code: "custom",
        message: "You must be at least 18 years old.",
        path: ["dateOfBirth"],
      });
    }

    if (
      [
        VisaStatusEnum.Citizenship,
        VisaStatusEnum.PermanentResidentVisa,
      ].includes(values.visaStatus as VisaStatusEnum)
    ) {
      if (!values.hasMedicare) {
        ctx.addIssue({
          code: "custom",
          message: "Please select an option.",
          path: ["hasMedicare"],
        });
      }
    }

    if (values.abn?.hasIncomeOnABN === "yes") {
      if (!values.abn.abnNumber) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter abn.",
          path: ["abn", "abnNumber"],
        });
      } else if (values.abn.abnNumber.length !== 11) {
        ctx.addIssue({
          code: "custom",
          message: "ABN must be 11 characters long.",
          path: ["abn", "abnNumber"],
        });
      }

      if (!values.abn.incomeOnABN) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter income.",
          path: ["abn", "incomeOnABN"],
        });
      }
    }

    if (values.shareMarket?.hasShareMarketTrade === "yes") {
      if (!values.shareMarket.incomeOnShareMarket) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter income.",
          path: ["shareMarket", "incomeOnShareMarket"],
        });
      }
    }

    if (values.spouse?.hasSpouseForFullYear === "yes") {
      if (values.spouse.firstName.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter first name.",
          path: ["spouse", "firstName"],
        });
      } else if (values.spouse.firstName.length < 2) {
        ctx.addIssue({
          code: "custom",
          message: "First name must be at least 2 characters long.",
          path: ["spouse", "firstName"],
        });
      }

      if (values.spouse.lastName.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter last name.",
          path: ["spouse", "lastName"],
        });
      } else if (values.spouse.lastName.length < 2) {
        ctx.addIssue({
          code: "custom",
          message: "Last name must be at least 2 characters long.",
          path: ["spouse", "lastName"],
        });
      }

      if (!values.spouse.dateOfBirth) {
        ctx.addIssue({
          code: "custom",
          message: "Please select a date.",
          path: ["spouse", "dateOfBirth"],
        });
      }

      if (!values.spouse.dateOfBirth) {
        ctx.addIssue({
          code: "custom",
          message: "Please select a date.",
          path: ["spouse", "dateOfBirth"],
        });
      }

      if (values.spouse.numberOfChildren.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter number of children.",
          path: ["spouse", "numberOfChildren"],
        });
      }

      if (values.spouse.taxFileNumber.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter tax file number.",
          path: ["spouse", "taxFileNumber"],
        });
      } else if (values.spouse.taxFileNumber.length !== 9) {
        ctx.addIssue({
          code: "custom",
          message: "Tax file number must be 9 characters long.",
          path: ["spouse", "taxFileNumber"],
        });
      }

      if (values.spouse.hasResidency.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please select an option.",
          path: ["spouse", "hasResidency"],
        });
      }

      if (values.spouse.taxableIncome.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter amount.",
          path: ["spouse", "taxableIncome"],
        });
      }
    }

    if (!values.identificationDoc?.asset) {
      ctx.addIssue({
        code: "custom",
        message: "Please upload document.",
        path: ["identificationDoc", "files"],
      });
    }

    if (!values.paymentDoc?.asset) {
      ctx.addIssue({
        code: "custom",
        message: "Please upload document.",
        path: ["paymentDoc", "files"],
      });
    }
  });

type TaxFilingFormValues = z.infer<typeof taxFilingFormSchema>;

export { taxFilingFormSchema, type TaxFilingFormValues };
