import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

export const consultAppointmentBookingFormSchema = z
  .object({
    type: z.string().nonempty({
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
    service: z.string().nonempty({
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
    hasAgreed: z.boolean().refine((value) => value, {
      message: "Please provide your consent to proceed.",
    }),
  })
  .superRefine((values, ctx) => {
    if (!values.scheduledAt.date) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["scheduledAt", "date"],
        message: "Please select a date.",
      });
    }
  });

export type ConsultAppointmentBookingFormValues = z.infer<
  typeof consultAppointmentBookingFormSchema
>;

export const consultInstructorBookingFormSchema = z.object({
  type: z.string().nonempty({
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
  service: z.string().nonempty({
    message: "Please select an option.",
  }),
  desiredScore: z.string().nonempty({
    message: "Please enter your desired score.",
  }),
  goal: z.string().nonempty({
    message: "Please select an option.",
  }),
  notes: z.string().optional(),
  hasAgreed: z.boolean().refine((value) => value, {
    message: "Please provide your consent to proceed.",
  }),
});

export type ConsultInstructorBookingFormValues = z.infer<
  typeof consultInstructorBookingFormSchema
>;
