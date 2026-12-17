import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Express Services Admin",
  shortName: "AD Express Services Admin",
  description:
    "Admin dashboard for AD Express Services. Manage users, monitor activity, and control all aspects of the ADXPS platform efficiently.",
  url: process.env.NEXT_PUBLIC_DOMAIN_ADMIN ?? "http://localhost:3003",
  keywords: [
    "ad express admin",
    "adxps admin dashboard",
    "adxps management",
    "admin panel",
    "adxps platform control",
  ],
});
