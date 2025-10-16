type FooterLinkItem = {
  title: string;
  href: string;
};

type FooterLink = {
  title: string;
  target: string;
  items: FooterLinkItem[];
};

export const footerLinks: FooterLink[] = [
  {
    title: "Link",
    target: "_self",
    items: [
      {
        href: "/#home",
        title: "Home",
      },
      {
        href: "/#services",
        title: "Services",
      },
      {
        href: "/#visas",
        title: "Visas",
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
        href: "https://www.facebook.com/profile.php?id=61575078440907",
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
