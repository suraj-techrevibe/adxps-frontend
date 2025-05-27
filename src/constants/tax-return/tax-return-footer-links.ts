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
      {
        href: "/cookie-policy",
        title: "Cookie Policy",
      },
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
