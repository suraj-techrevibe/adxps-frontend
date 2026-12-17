import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Consult",
  shortName: "AD Consult",
  description:
    "We offer comprehensive and professional consultation services to students and professionals who aspire to pursue higher education or career opportunities abroad.",
  url: process.env.NEXT_PUBLIC_DOMAIN_CONSULT ?? "http://localhost:3006",
  keywords: [
    "Best migration agent in Sydney",
    "AD Consult",
    "skilled work regional visa benefits",
    "ad consult",
    "consultancy",
    "college admissions",
    "education counselling",
    "migration counselling",
    "professional year",
    "pte/naati preparation",
    "health cover",
  ],
});
