import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

import { TravelTypeEnum } from "@/types/travel";

export const travelStarterFormSchema = z
  .object({
    travelType: z.string().nonempty(),
    passengers: z.object({
      adults: z.number().min(1),
      children: z.number().min(0),
      infants: z.number().min(0),
    }),
    ticketCategory: z.string().nonempty(),
    departureLocation: z.string().nonempty({
      message: "Please select location.",
    }),
    destinationLocation: z.string().nonempty({
      message: "Please select location",
    }),
    date: z.object({
      from: z.date().nullable(),
      to: z.date().nullable().optional(),
    }),
  })
  .superRefine((values, ctx) => {
    if (values.departureLocation === values.destinationLocation) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a different location.",
        path: ["destinationLocation"],
      });
    }

    if (!values.date.from) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select departure date.",
        path: ["date"],
      });
    }

    if (values.travelType === TravelTypeEnum.RETURN && !values.date.to) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select return date.",
        path: ["date"],
      });
    }
  });

export type TravelStarterFormValues = z.infer<typeof travelStarterFormSchema>;

export const travelPassengerFormSchema = z.object({
  adults: z
    .object({
      fullName: z.string().nonempty({
        message: "Please enter full name.",
      }),
    })
    .array(),
  children: z.array(
    z.object({
      fullName: z.string().nonempty({
        message: "Please enter full name.",
      }),
    })
  ),
  infants: z.array(
    z.object({
      fullName: z.string().nonempty({
        message: "Please enter full name.",
      }),
    })
  ),
});

export type TravelPassengerFormValues = z.infer<
  typeof travelPassengerFormSchema
>;

export const travelFlightSegmentFormSchema = z
  .object({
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
    passengers: travelPassengerFormSchema,
  })
  .superRefine((values, ctx) => {
    if (values.departureLocation === values.destinationLocation) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a different location.",
        path: ["destinationLocation"],
      });
    }

    if (!values.departureDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a date.",
        path: ["departureDate"],
      });
    }
  });

export type TravelFlightSegmentFormValues = z.infer<
  typeof travelFlightSegmentFormSchema
>;

export const travelFlightBookingFormSchema = z
  .object({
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
      .refine((value) => isValidPhoneNumber(value), {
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
    travelType: z.string().nonempty({
      message: "Please select an option.",
    }),
    segments: travelFlightSegmentFormSchema.array().min(1, {
      message: "There must be at least one travel segment.",
    }),
    returnDate: z.date().nullable(),
    notes: z.string().optional(),
    hasAgreed: z.boolean().refine((value) => value, {
      message: "Please provide your consent to proceed.",
    }),
  })
  .superRefine((values, ctx) => {
    if (values.travelType === TravelTypeEnum.RETURN && !values.returnDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a date.",
        path: ["returnDate"],
      });
    }
  });

export type TravelFlightBookingFormValues = z.infer<
  typeof travelFlightBookingFormSchema
>;

export const travelPackageBookingFormSchema = z
  .object({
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
      .refine((value) => isValidPhoneNumber(value), {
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
    address: z
      .string()
      .nonempty({
        message: "Please enter address.",
      })
      .min(2, {
        message: "Address must be at least 2 characters long.",
      }),
    packageName: z
      .string()
      .nonempty({
        message: "Please enter package name.",
      })
      .min(2, {
        message: "Package name must be at least 2 characters long.",
      }),
    duration: z.string().nonempty({
      message: "Please enter duration.",
    }),
    destinationLocation: z
      .array(z.string())
      .min(1, {
        message: "Please enter at least one location.",
      })
      .max(5, {
        message: "You can enter up to 5 locations only.",
      }),
    departureDate: z.date().nullable(),
    passengers: travelPassengerFormSchema,
    includeAirportPickup: z.string().nonempty({
      message: "Please select an option.",
    }),
    includeHotelBooking: z.string().nonempty({
      message: "Please select an option.",
    }),
    notes: z.string().optional(),
    hasAgreed: z.boolean().refine((value) => value, {
      message: "Please provide your consent to proceed.",
    }),
  })
  .superRefine((values, ctx) => {
    if (!values.departureDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a date.",
        path: ["departureDate"],
      });
    }
  });

export type TravelPackageBookingFormValues = z.infer<
  typeof travelPackageBookingFormSchema
>;

export const travelContactFormSchema = z.object({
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
    .refine((value) => isValidPhoneNumber(value), {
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
  purpose: z.string().nonempty({
    message: "Please select an option.",
  }),
  notes: z
    .string()
    .nonempty({
      message: "Please enter comments.",
    })
    .min(25, {
      message: "Comments must be at least 25 characters long.",
    }),
});

export type TravelContactFormValues = z.infer<typeof travelContactFormSchema>;

export const travelFlightDealFormSchema = z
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
    status: z.string().nonempty({
      message: "Please select an option.",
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
  })
  .superRefine((values, ctx) => {
    if (!values.departureDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a date.",
        path: ["departureDate"],
      });
    }

    if (values.travelType === TravelTypeEnum.RETURN && !values.returnDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a date.",
        path: ["returnDate"],
      });
    }

    if (!values.cover?.asset) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please upload an image.",
        path: ["cover", "files"],
      });
    }
  });

export type TravelFlightDealFormValues = z.infer<
  typeof travelFlightDealFormSchema
>;
