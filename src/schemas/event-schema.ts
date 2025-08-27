import { z } from "zod";

export const eventSearchFormSchema = z.object({
  title: z.string(),
  location: z.string(),
});

export type EventSearchFormValues = z.infer<typeof eventSearchFormSchema>;
