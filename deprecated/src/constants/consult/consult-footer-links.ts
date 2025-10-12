type ConsultFooterLinkItem = {
  title: string;
  href: string;
};

type ConsultFooterLink = {
  title: string;
  target: string;
  items: ConsultFooterLinkItem[];
};

export const consultFooterLinks: ConsultFooterLink[] = [
  {
    title: "Link",
    target: "_self",
    items: [
      {
        href: "/consult#home",
        title: "Home",
      },
      {
        href: "/consult#services",
        title: "Services",
      },
      {
        href: "/consult#visas",
        title: "Visas",
      },
      {
        href: "/consult#faqs",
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
        href: "/consult/privacy-policy",
        title: "Privacy Policy",
      },
      {
        href: "/consult/terms-of-service",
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
