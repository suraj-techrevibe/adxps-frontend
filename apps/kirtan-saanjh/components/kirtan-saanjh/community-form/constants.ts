import { z } from "zod";

// Zod schema
export const formSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    organisationName: z.string().min(1, "Organisation name is required"),
    email: z.string().email("Enter a valid email address"),
    organisationDetails: z.string().min(1, "Organisation details are required"),
    website: z.string().url("Enter a valid URL").optional().or(z.literal("")),
    partnerType: z.string().min(1, "Please select a partner type"),
    interestMessage: z.string().min(10, "Please tell us at least a little about your interest"),
    notes: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;

// Partner type cards
export const PARTNER_TYPES = [
    { title: "Sponsors", description: "Support the event and get brand visibility" },
    { title: "Audio & Video Partner", description: "Capture every beautiful moment of Kirtan Saanjh." },
    { title: "Production Partner", description: "Support the event and get brand visibility" },
    { title: "Venue Partner", description: "Support the event and get brand visibility" },
    { title: "Food Partner", description: "Support the event and get brand visibility" },
    { title: "Logistics Partner", description: "Support the event and get brand visibility" },
    { title: "Media Partner", description: "Support the event and get brand visibility" },
    { title: "Regular Donor", description: "Support the event and get brand visibility" },
] as const;


