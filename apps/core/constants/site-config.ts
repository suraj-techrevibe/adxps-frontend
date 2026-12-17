import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Express Services",
  shortName: "AD Express Services",
  description:
    "AD Express Services is Sydney-based and provides services in Australia. Visas, tax, travel, remittance and more under one roof.",
  url: process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000",
  keywords: [
    "AD Express Services Sydney",
    "Sydney based business services",
    "all-in-one migrant services Australia",
    "ad express services",
    "all-in-one agency",
    "trusted agency",
    "professional services",
  ],
});
