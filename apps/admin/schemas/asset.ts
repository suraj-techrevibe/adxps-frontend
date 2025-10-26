import { z } from "zod";

const assetSchema = z.object({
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

type Asset = z.infer<typeof assetSchema>;

export { assetSchema, type Asset };
