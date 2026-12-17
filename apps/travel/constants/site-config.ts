import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Travel",
  shortName: "AD Travel",
  description:
    "A dedicated travel agency providing seamless flight bookings, personalized travel packages, and expert visa assistance tailored to your needs.",
  url: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL ?? "http://localhost:3005",
  keywords: [
    "AD Travel",
    "travel flight booking",
    "travel package booking",
    "visa assistance",
    "international travel",
    "seamless booking services",
  ],
});
