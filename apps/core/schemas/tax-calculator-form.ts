import { z } from "zod";

const taxCalulatorFormSchema = z.object({
  grossAnnualIncome: z
    .string()
    .min(1, { message: "Please enter an amount." })
    .refine((value) => Number(value) >= 0, { message: "Amount must not be less than 0." }),
  totalTaxWithheld: z
    .string()
    .min(1, { message: "Please enter an amount." })
    .refine((value) => Number(value) >= 0, { message: "Amount must not be less than 0." }),
  residency: z.enum(["resident", "non_resident"]),
  medicareStatus: z.enum(["standard", "full_exempt"]),
  businessIncome: z.string().refine(
    (value) => value.length === 0 || Number(value) >= 0,
    { message: "Amount must not be less than 0." }
  ),
  totalDeduction: z.string().refine(
    (value) => value.length === 0 || Number(value) >= 0,
    { message: "Amount must not be less than 0." }
  ),
  otherIncome: z.string().refine(
    (value) => value.length === 0 || Number(value) >= 0,
    { message: "Amount must not be less than 0." }
  ),
  otherOffsets: z.string().refine(
    (value) => value.length === 0 || Number(value) >= 0,
    { message: "Amount must not be less than 0." }
  ),
});

type TaxCalulatorFormValues = z.infer<typeof taxCalulatorFormSchema>;

export { taxCalulatorFormSchema, type TaxCalulatorFormValues };
