import { z } from "zod";

export const eventSearchFormSchema = z.object({
  title: z.string(),
  location: z.string(),
});

export type EventSearchFormValues = z.infer<typeof eventSearchFormSchema>;

export const eventFormSchema = z.object({
  title: z
    .string()
    .nonempty({
      message: "Please enter title.",
    })
    .min(10, {
      message: "Title must be at least 10 characters long.",
    }),
  description: z
    .string()
    .nonempty({
      message: "Please enter description.",
    })
    .min(50, {
      message: "Description must be at least 50 characters long.",
    }),
  category: z.string().nonempty({
    message: "Please select an option.",
  }),
  cover: z
    .object({
      files: z.array(z.instanceof(File)),
      asset: z.string().optional(),
    })
    .refine((values) => values.asset, {
      message: "Please upload cover image",
      path: ["files"],
    })
    .refine((values) => z.string().url().safeParse(values.asset).success, {
      message: "Cover image must be an url",
      path: ["files"],
    }),
  venue: z.object({
    name: z
      .string()
      .nonempty({
        message: "Please enter venue name.",
      })
      .min(2, {
        message: "Venue name must be at least 2 characters long.",
      }),
    address: z
      .string()
      .nonempty({
        message: "Please enter address.",
      })
      .min(2, {
        message: "Address must be at least 2 characters long.",
      }),
    city: z
      .string()
      .nonempty({
        message: "Please enter city.",
      })
      .min(2, {
        message: "City must be at least 2 characters long.",
      }),
    country: z
      .string()
      .nonempty({
        message: "Please enter country.",
      })
      .min(2, {
        message: "Country must be at least 2 characters long.",
      }),
    coordinates: z.object({
      lat: z.string().optional(),
      lng: z.string().optional(),
    }),
  }),
  schedule: z.object({
    start: z.object({
      date: z
        .date()
        .nullable()
        .refine((value) => value, {
          message: "Please select start date.",
        }),
      time: z
        .string()
        .nonempty({
          message: "Please enter start time.",
        })
        .time({
          message: "Start time is invalid.",
        }),
    }),
    end: z.object({
      date: z
        .date()
        .nullable()
        .refine((value) => value, {
          message: "Please select end date.",
        }),
      time: z
        .string()
        .nonempty({
          message: "Please enter end time.",
        })
        .time({
          message: "End time is invalid.",
        }),
    }),
    entry: z
      .string()
      .nonempty({
        message: "Please enter entry time.",
      })
      .time({
        message: "Entry time is invalid.",
      }),
    timezone: z.string().nonempty({
      message: "Please enter timezone.",
    }),
  }),
  tickets: z
    .array(
      z.object({
        variant: z
          .string()
          .nonempty({
            message: "Please enter ticket name.",
          })
          .min(2, {
            message: "Ticket name must be at least 2 charcters long.",
          }),
        price: z
          .string()
          .nonempty({
            message: "Please enter ticket price.",
          })
          .refine((value) => !isNaN(Number(value)), {
            message: "Ticket price must be number.",
          })
          .refine((value) => Number(value) >= 0, {
            message: "Ticket price must not be less than 0.",
          }),
        currency: z
          .string()
          .nonempty({
            message: "Please enter currency code.",
          })
          .trim()
          .length(3, {
            message: "Currency code must be of 3 characters long.",
          }),
        quantity: z
          .string()
          .nonempty({
            message: "Please enter ticket quantity.",
          })
          .refine((value) => !isNaN(Number(value)), {
            message: "Ticket quantity must be number.",
          })
          .refine((value) => Number(value) >= 0, {
            message: "Ticket quantity must not be less than 0.",
          }),
      })
    )
    .min(1, {
      message: "Tickets must contain at least one item.",
    }),
  organizer: z.object({
    name: z
      .string()
      .nonempty({
        message: "Please enter organizer name.",
      })
      .min(2, {
        message: "Organizer name must be at least 2 characters long",
      }),
    email: z
      .string()
      .nonempty({
        message: "Please enter organizer email.",
      })
      .email({
        message: "Organizer email is invalid",
      }),
  }),
  refundPolicy: z
    .string()
    .nonempty({
      message: "Please enter refund policy.",
    })
    .min(25, {
      message: "Refund policy must be at least 25 characters long.",
    }),
  minimumAge: z.string().optional(),
  isTransferable: z.string().nonempty({
    message: "Please select an option.",
  }),
  tags: z.array(
    z.string().trim().nonempty({
      message: "Please enter tag",
    })
  ),
});

export type EventFormValues = z.infer<typeof eventFormSchema>;
