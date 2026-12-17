import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Tax",
  shortName: "AD Tax",
  description:
    "We are a trusted tax-return agency dedicated to providing accurate, reliable, and personalized tax services for individuals and businesses.",
  url: process.env.NEXT_PUBLIC_DOMAIN_TAX ?? "http://localhost:3004",
  keywords: [
    "TFN tax return online Sydney",
    "Best home loan broker Sydney",
    "tax agent Sydney",
    "tax accountant for small business",
    "tax return for students",
    "ad tax",
    "tax return",
    "file tax",
    "tax expert booking",
    "tax refund",
  ],
});
