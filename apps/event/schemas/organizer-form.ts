import { z } from "zod";
import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

const organizerSchema = z.object({
    firstName: z
        .string()
        .min(2, "First name must be at least 2 characters")
        .max(50)
        .regex(/^[A-Za-z\s'-]+$/, "First name contains invalid characters"),
    lastName: z
        .string()
        .min(2, "Last name must be at least 2 characters")
        .max(50)
        .regex(/^[A-Za-z\s'-]+$/, "Last name contains invalid characters"),
    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    phone: z
        .string()
        .nonempty("Phone number is required")
        .refine((value) => isValidPhoneNumber(value), {
            message: "Please enter a valid phone number.",
        }),
    organizationName: z
        .string()
        .min(2, "Organisation name must be at least 2 characters")
        .max(100),
    organizationType: z.enum(
        ["charity", "corporate", "community", "individual"] as const,
        { error: "Please select an organisation type" }
    ),
    eventsDescription: z
        .string()
        .min(20, "Please describe your events in at least 20 characters")
        .max(1000),
    eventsPerYear: z
        .string()
        .min(1, "Please select expected events per year"),
    website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
    additionalInfo: z.string().max(500).optional(),
    agreeToTerms: z.literal(true, {
        error: "You must agree to the terms to proceed",
    }),
});

export type OrganizerFormData = z.infer<typeof organizerSchema>;
export default organizerSchema;