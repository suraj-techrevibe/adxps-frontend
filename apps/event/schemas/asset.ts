import { z } from "zod";

export const assetSchema = z.object({
  id: z.string(),
  publicId: z.string(),
  resourceType: z.string(),
  format: z.string(),
  bytes: z.number(),
  url: z.string(),
  originalFilename: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Asset = z.infer<typeof assetSchema>;
