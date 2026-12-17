import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "AD Express Services Account",
  shortName: "AD Express Services Account",
  description:
    "Manage your AD Express Services account with ease. Access your dashboard, track services, and stay connected with your all-in-one agency.",
  url: process.env.NEXT_PUBLIC_DOMAIN_ACCOUNT ?? "http://localhost:3002",
  keywords: [
    "ad express accounts",
    "adxps account",
    "customer dashboard",
    "account management",
    "ad express services",
  ],
});
