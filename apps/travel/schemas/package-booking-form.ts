import { z } from "zod";

import { passengerFormSchema } from "@/schemas/passenger-form";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

const packageBookingFormSchema = z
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
      .refine(
        (value) =>
          value.match(
            /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i
          ),
        {
          error: "Please enter a valid email address.",
        }
      ),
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
    passengers: passengerFormSchema,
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
        code: "custom",
        message: "Please select a date.",
        path: ["departureDate"],
      });
    }
  });

type PackageBookingFormValues = z.infer<typeof packageBookingFormSchema>;

export { packageBookingFormSchema, type PackageBookingFormValues };
