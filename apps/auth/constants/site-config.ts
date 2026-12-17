import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Express Services Auth Portal",
  shortName: "AD Express Services Auth",
  description:
    "Securely access and manage your AD Express Services account. Log in, register, and stay connected with our all-in-one service platform.",
  url: process.env.NEXT_PUBLIC_DOMAIN_AUTH ?? "http://localhost:3001",
  keywords: ["ad express services", "adxps authentication", "adxps login"],
});
