import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

export const consultAppointmentBookingFormSchema = z.object({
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
});

export type ConsultAppointmentBookingFormValues = z.infer<
  typeof consultAppointmentBookingFormSchema
>;

export type ConsultAppointmentBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
};

export type ConsultAppointmentBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
  createdAt: string;
  updateAt: string;
};

export const consultClassBookingFormSchema = z.object({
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
  mode: z.string().nonempty({
    message: "Please select an option.",
  }),
  notes: z.string().optional(),
});

export type ConsultClassBookingFormValues = z.infer<
  typeof consultClassBookingFormSchema
>;

export type ConsultClassBookingCreatePayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  desiredScore: string;
  goal: string;
  mode: string;
  notes?: string;
};

export type ConsultClassBooking = {
  id: string;
  referenceNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  desiredScore: string;
  goal: string;
  mode: string;
  notes: string | null;
  createdAt: string;
  updateAt: string;
};
