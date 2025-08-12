import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

export const consultAppointmentBookingFormSchema = z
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
      .email({
        message: "Please enter a valid email address.",
      }),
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
    .email({
      message: "Please enter a valid email address.",
    }),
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
  desiredScore: z
    .string()
    .nonempty({
      message: "Please enter your desired score.",
    })
    .trim()
    .min(2, {
      message: "Desired score must be at least 2 characters long.",
    }),
  goal: z.string().nonempty({
    message: "Please select an option.",
  }),
  classMode: z.string().nonempty({
    message: "Please select an option.",
  }),
  notes: z.string().trim().optional(),
  hasAgreed: z.boolean().refine((value) => value, {
    message: "Please provide your consent to proceed.",
  }),
});

export type ConsultInstructorBookingFormValues = z.infer<
  typeof consultInstructorBookingFormSchema
>;
