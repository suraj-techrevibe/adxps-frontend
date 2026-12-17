import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Events",
  shortName: "AD Events",
  description:
    "We are a trusted agency providing secure and efficient ticket booking for concerts, sports, and events.",
  url: process.env.NEXT_PUBLIC_DOMAIN_EVENT ?? "http://localhost:3007",
  keywords: [
    "buy event tickets Sydney",
    "concert ticket booking Sydney",
    "event organisers Sydney",
    "ad events",
    "event ticket booking",
  ],
});
