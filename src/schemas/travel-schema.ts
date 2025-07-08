import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

export enum TravelTypeEnum {
  ONE_WAY = "ONE_WAY",
  TWO_WAY = "TWO_WAY",
  MULTI_CITY = "MULTI_CITY",
}

export enum TicketCategoryEnum {
  ECONOMY = "ECONOMY",
  PREMIUM_ECONOMY = "PREMIUM_ECONOMY",
  BUSINESS_CLASS = "BUSINESS_CLASS",
  FIRST_CLASS = "FIRST_CLASS",
}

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

    if (values.travelType === TravelTypeEnum.TWO_WAY && !values.date.to) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select return date.",
        path: ["date"],
      });
    }
  });

export type TravelStarterFormValues = z.infer<typeof travelStarterFormSchema>;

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
    passengers: z.object({
      adults: z
        .object({
          fullName: z.string().nonempty({
            message: "Please enter full name.",
          }),
        })
        .array(),
      children: z
        .object({
          fullName: z.string().nonempty({
            message: "Please enter full name.",
          }),
        })
        .array(),
      infants: z
        .object({
          fullName: z.string().nonempty({
            message: "Please enter full name.",
          }),
        })
        .array(),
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
    if (values.travelType === TravelTypeEnum.TWO_WAY && !values.returnDate) {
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

export type TravelPassengerGroup = {
  adults: string[];
  children: string[];
  infants: string[];
};

export type TravelFlightSegment = {
  ticketCategory: TicketCategoryEnum;
  departureLocation: string;
  destinationLocation: string;
  departureDate: string;
  passengers: TravelPassengerGroup | null;
};

export type TravelFlightBooking = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  travelType: TravelTypeEnum;
  segments: TravelFlightSegment[];
  returnDate: string | null;
  notes: string | null;
  hasAgreed: boolean;
  createdAt: string;
  updatedAt: string;
  referenceNumber: string;
};

export type TravelFlightSegmentModified = Omit<
  TravelFlightSegment,
  "ticketCategory"
> & {
  ticketCategory: string;
};

export type TravelFlightBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  travelType: string;
  segments: TravelFlightSegmentModified[];
  returnDate?: string;
  notes?: string;
  hasAgreed: boolean;
};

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
      .string()
      .nonempty({
        message: "Please enter destination location.",
      })
      .min(2, {
        message: "Destination Location must be at least 2 characters long.",
      }),
    departureDate: z.date().nullable(),
    passengers: z.object({
      adults: z
        .object({
          fullName: z.string().nonempty({
            message: "Please enter full name.",
          }),
        })
        .array(),
      children: z
        .object({
          fullName: z.string().nonempty({
            message: "Please enter full name.",
          }),
        })
        .array(),
      infants: z
        .object({
          fullName: z.string().nonempty({
            message: "Please enter full name.",
          }),
        })
        .array(),
    }),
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

export type TravelPackageBooking = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  packageName: string;
  duration: number;
  destinationLocation: string;
  departureDate: string;
  passengers: TravelPassengerGroup | null;
  includeAirportPickup: boolean;
  includeHotelBooking: boolean;
  notes: string | null;
  hasAgreed: boolean;
  createdAt: string;
  updatedAt: string;
  referenceNumber: string;
};

export type TravelPackageBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  packageName: string;
  duration: number;
  destinationLocation: string;
  departureDate: string;
  passengers: TravelPassengerGroup;
  includeAirportPickup: boolean;
  includeHotelBooking: boolean;
  notes?: string;
  hasAgreed: boolean;
};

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

export type TravelContactSubmitPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  purpose: string;
  notes: string;
};
