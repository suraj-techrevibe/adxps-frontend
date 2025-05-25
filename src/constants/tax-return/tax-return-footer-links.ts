type TaxReturnFooterLinkItem = {
  title: string;
  href: string;
};

type TaxReturnFooterLink = {
  title: string;
  target: string;
  items: TaxReturnFooterLinkItem[];
};

export const taxReturnFooterLinks: TaxReturnFooterLink[] = [
  {
    title: "Link",
    target: "_self",
    items: [
      {
        href: "/tax-return#home",
        title: "Home",
      },
      {
        href: "/tax-return#why-ad-tax",
        title: "Why AD Tax?",
      },
      {
        href: "/tax-return#calculator",
        title: "Calculate Tax",
      },
      {
        href: "/tax-return#faqs",
        title: "FAQs",
      },
    ],
  },
  {
    title: "Company",
    target: "_self",
    items: [
      {
        href: "/cookie-policy",
        title: "Cookie Policy",
      },
      {
        href: "/privacy-policy",
        title: "Privacy Policy",
      },
      {
        href: "/terms-of-service",
        title: "Terms of Service",
      },
    ],
  },
  {
    title: "Social",
    target: "_blank",
    items: [
      {
        href: "https://www.facebook.com",
        title: "Facebook",
      },
      {
        href: "https://www.instagram.com",
        title: "Instagram",
      },
      {
        href: "https://www.twitter.com",
        title: "Twitter",
      },
      {
        href: "https://www.whatsapp.com",
        title: "Whatsapp",
      },
    ],
  },
];
