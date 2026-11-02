import { z } from "zod";

import { TravelTypeEnum } from "@workspace/types/travel";

const travelFlightDealFormSchema = z
  .object({
    airlines: z.string().nonempty({
      message: "Please enter airlines name.",
    }),
    travelType: z.string().nonempty({
      message: "Please select an option.",
    }),
    ticketCategory: z.string().nonempty({
      message: "Please select an option.",
    }),
    departureLocation: z.string().nonempty({
      message: "Please select a location.",
    }),
    destinationLocation: z.string().nonempty({
      message: "Please select a location.",
    }),
    departureDate: z.date().nullable(),
    returnDate: z.date().nullable(),
    price: z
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
          message: "Price must not be less than 0.",
        }
      ),
    cover: z.object({
      files: z.array(z.instanceof(File)),
      asset: z.string().optional(),
    }),
    order: z
      .string()
      .min(1, {
        message: "Please enter a number.",
      })
      .refine(
        (value) => {
          const amount = Number(value);
          return amount >= 0;
        },
        {
          message: "Order must not be less than 0.",
        }
      ),
    targetForm: z
      .string({
        message: "Target form must be string",
      })
      .trim()
      .nonempty({
        message: "Target form must not be empty",
      }),
  })
  .superRefine((values, ctx) => {
    if (!values.departureDate) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a date.",
        path: ["departureDate"],
      });
    }

    if (values.travelType === TravelTypeEnum.RETURN && !values.returnDate) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a date.",
        path: ["returnDate"],
      });
    }

    if (!values.cover?.asset) {
      ctx.addIssue({
        code: "custom",
        message: "Please upload an image.",
        path: ["cover", "files"],
      });
    }
  });

type TravelFlightDealFormValues = z.infer<typeof travelFlightDealFormSchema>;

export { travelFlightDealFormSchema, type TravelFlightDealFormValues };
