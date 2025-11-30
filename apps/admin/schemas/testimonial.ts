import z from "zod";

const testimonialFormSchema = z.object({
  quote: z
    .string()
    .nonempty({
      error: "Please enter quote.",
    })
    .min(25, {
      error: "Quote must be at least 25 characters long.",
    }),
  rating: z
    .number()
    .int({
      message: "Rating must be whole number.",
    })
    .gte(1, {
      message: "Rating must be greater than 0.",
    })
    .lte(5, {
      message: "Rating must not be greater than 5.",
    }),
  user: z.object({
    name: z.string().nonempty({
      error: "Please enter name of the user.",
    }),
    tagline: z.string().nonempty({
      error: "Plase enter role of the user.",
    }),
    avatar: z
      .object({
        files: z.array(z.instanceof(File)),
        asset: z.string().trim().optional(),
      })
      .refine((values) => values.asset, {
        error: "Please upload avatar",
        path: ["files"],
      })
      .refine((values) => z.url().safeParse(values.asset).success, {
        error: "Avatar must be an url",
        path: ["files"],
      }),
  }),
  siteScopes: z.array(z.string()).min(1, {
    error: "Please select at least one option.",
  }),
  order: z.string(),
});

type TestimonialFormValues = z.infer<typeof testimonialFormSchema>;

export { testimonialFormSchema, type TestimonialFormValues };
