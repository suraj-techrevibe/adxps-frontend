import z from "zod";

export const contactSchema = z.object({
    firstName: z
        .string()
        .min(2, "First name must be at least 2 characters")
        .max(50, "First name must be under 50 characters")
        .regex(/^[A-Za-z\s'-]+$/, "First name contains invalid characters"),
    lastName: z
        .string()
        .min(2, "Last name must be at least 2 characters")
        .max(50, "Last name must be under 50 characters")
        .regex(/^[A-Za-z\s'-]+$/, "Last name contains invalid characters"),
    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),
    phone: z
        .string()
        .min(7, "Phone number must be at least 7 digits")
        .max(15, "Phone number must be under 15 digits")
        .regex(/^\+?[\d\s\-().]+$/, "Please enter a valid phone number"),
    message: z
        .string()
        .min(10, "Message must be at least 10 characters")
        .max(1000, "Message must be under 1000 characters"),
    helpType: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
