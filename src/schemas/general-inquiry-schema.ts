import { z } from "zod";
import { isValidPhoneNumber } from "react-phone-number-input";

export const generalInquiryFormSchema = z.object({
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
  notes: z
    .string()
    .nonempty({
      message: "Please enter comments.",
    })
    .min(25, {
      message: "Comments must be at least 25 characters long.",
    }),
});

export type GeneralInquiryFormValues = z.infer<typeof generalInquiryFormSchema>;

export type GeneralInquirySubmitPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  notes: string;
};

export type GeneralInquiry = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  notes: string;
};
