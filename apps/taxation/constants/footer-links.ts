type FooterLinkItem = {
  title: string;
  href: string;
};

type FooterLink = {
  title: string;
  target: string;
  items: FooterLinkItem[];
};

const footerLinks: FooterLink[] = [
  {
    title: "Quick Links",
    target: "_self",
    items: [
      {
        href: "/#home",
        title: "Home",
      },
      {
        href: "/contact",
        title: "Contact",
      },
      {
        href: "/#why-ad-tax",
        title: "Why AD Tax?",
      },
      {
        href: "/#calculator",
        title: "Calculate Tax",
      },
      {
        href: "/#faqs",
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
        href: "https://www.facebook.com/profile.php?id=61574667101050",
        title: "Facebook",
      },
      {
        href: "https://www.instagram.com/adxps.com.au/",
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

export { footerLinks };
