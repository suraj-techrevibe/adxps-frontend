import { createSiteConfig } from "@workspace/utils/site-config";

export const siteConfig = createSiteConfig({
  name: "Kirtan Saanjh",
  shortName: "Kirtan Saanjh",
  description:
    "Join us for an evening of devotion, music, and community at Kirtan Saanjh.",
  url: process.env.NEXT_PUBLIC_DOMAIN_KIRTAN ?? "http://localhost:3008",
  keywords: ["kirtan", "saanjh", "community", "devotion", "music"],
});
