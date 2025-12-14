import z from "zod";

const careerFormSchema = z.object({
  title: z
    .string()
    .nonempty({
      error: "Please enter title.",
    })
    .min(15, {
      error: "Title must be at least 25 characters long.",
    }),
  summary: z
    .string()
    .nonempty({
      error: "Plase enter summary.",
    })
    .min(25, {
      error: "Summary must be at least 25 characters long.",
    }),
  department: z.string().nonempty({
    error: "Please select an option.",
  }),
  employmentType: z.string().nonempty({
    error: "Please select an option.",
  }),
  experienceLevel: z.string().nonempty({
    error: "Please select an option.",
  }),
  workSetting: z.string().nonempty({
    error: "Please select an option.",
  }),
  location: z.string().optional(),
  salary: z
    .object({
      min: z.string().optional(),
      max: z.string().optional(),
      currency: z.string().optional(),
      isNegotiable: z.boolean(),
    })
    .superRefine((values, ctx) => {
      if (!values.isNegotiable) {
        if (!values.currency) {
          ctx.addIssue({
            code: "custom",
            message: "Please select an option.",
            path: ["currency"],
          });
        } else if (values.currency.length === 0) {
          ctx.addIssue({
            code: "custom",
            message: "Please select an option.",
            path: ["currency"],
          });
        }

        if (!values.min) {
          ctx.addIssue({
            code: "custom",
            message: "Please select an option.",
            path: ["min"],
          });
        } else if (isNaN(parseInt(values.min))) {
          ctx.addIssue({
            code: "custom",
            message: "Please enter a valid amount.",
            path: ["min"],
          });
        } else if (parseInt(values.min) <= 0) {
          ctx.addIssue({
            code: "custom",
            message: "Amount must be greate than 0.",
            path: ["min"],
          });
        }

        if (!values.max) {
          ctx.addIssue({
            code: "custom",
            message: "Please select an option.",
            path: ["max"],
          });
        } else if (isNaN(parseInt(values.max))) {
          ctx.addIssue({
            code: "custom",
            message: "Please enter a valid amount.",
            path: ["max"],
          });
        } else if (parseInt(values.max) <= 0) {
          ctx.addIssue({
            code: "custom",
            message: "Amount must be greate than 0.",
            path: ["max"],
          });
        }
      }
    }),
  numberOfCandidate: z
    .string()
    .nonempty({
      message: "Please enter required number of candidate.",
    })
    .refine((value) => Number(value) > 0, {
      message: "Number of candidate must be greater than 0.",
    }),
  description: z
    .string()
    .nonempty({
      error: "Please enter description.",
    })
    .min(25, {
      error: "Description must be at least 25 characters long.",
    }),
  qualifications: z
    .string()
    .nonempty({
      error: "Please enter qualifications.",
    })
    .min(25, {
      error: "Qualifications must be at least 25 characters long.",
    }),
  responsibilities: z
    .string()
    .nonempty({
      error: "Please enter responsibilities.",
    })
    .min(25, {
      error: "Responsibilities must be at least 25 characters long.",
    }),
  deadline: z
    .date()
    .nullable()
    .refine((value) => value, {
      message: "Please select date.",
    }),
});

type CareerFormValues = z.infer<typeof careerFormSchema>;

export { careerFormSchema, type CareerFormValues };
