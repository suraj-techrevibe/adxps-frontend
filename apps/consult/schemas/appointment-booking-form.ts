import { z } from "zod";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

export const appointmentBookingFormSchema = z
  .object({
    appointmentType: z.string().nonempty({
      message: "Please select an option.",
    }),
    scheduledAt: z.object({
      date: z.date().nullable(),
      time: z.string().nonempty({
        message: "Please select a time.",
      }),
    }),
    firstName: z
      .string()
      .nonempty({
        message: "Please enter first name.",
      })
      .trim()
      .min(2, {
        message: "First name must be at least 2 characters long.",
      }),
    lastName: z
      .string()
      .nonempty({
        message: "Please enter last name.",
      })
      .trim()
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
      .trim()
      .min(2, {
        message: "Address must be at least 2 characters long.",
      }),
    service: z.string().nonempty({
      message: "Please select an option.",
    }),
    notes: z
      .string()
      .nonempty({
        message: "Please enter comments.",
      })
      .trim()
      .min(25, {
        message: "Comments must be at least 25 characters long.",
      }),
    hasAgreed: z.boolean().refine((value) => value, {
      message: "Please provide your consent to proceed.",
    }),
  })
  .superRefine((values, ctx) => {
    if (!values.scheduledAt.date) {
      ctx.addIssue({
        code: "custom",
        path: ["scheduledAt", "date"],
        message: "Please select a date.",
      });
    }
  });

export type AppointmentBookingFormValues = z.infer<
  typeof appointmentBookingFormSchema
>;
