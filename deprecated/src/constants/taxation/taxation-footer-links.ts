type TaxationFooterLinkItem = {
  title: string;
  href: string;
};

type TaxationFooterLink = {
  title: string;
  target: string;
  items: TaxationFooterLinkItem[];
};

export const taxationFooterLinks: TaxationFooterLink[] = [
  {
    title: "Link",
    target: "_self",
    items: [
      {
        href: "/taxation#home",
        title: "Home",
      },
      {
        href: "/taxation#why-ad-tax",
        title: "Why AD Tax?",
      },
      {
        href: "/taxation#calculator",
        title: "Calculate Tax",
      },
      {
        href: "/taxation#faqs",
        title: "FAQs",
      },
    ],
  },
  {
    title: "Company",
    target: "_self",
    items: [
      // {
      //   href: "/cookie-policy",
      //   title: "Cookie Policy",
      // },
      {
        href: "/taxation/privacy-policy",
        title: "Privacy Policy",
      },
      {
        href: "/taxation/terms-of-service",
        title: "Terms of Service",
      },
    ],
  },
  {
    title: "Social",
    target: "_blank",
    items: [
      {
        href: "https://www.facebook.com/profile.php?id=61574667101050",
        title: "Facebook",
      },
      {
        href: "https://www.instagram.com/adxps_services",
        title: "Instagram",
      },
      {
        href: "https://www.tiktok.com/@adxps_services",
        title: "Tiktok",
      },
      {
        href: "https://wa.me/61451618045",
        title: "Whatsapp",
      },
    ],
  },
];
