type EventFooterLinkItem = {
  title: string;
  href: string;
};

type EventFooterLink = {
  title: string;
  target: string;
  items: EventFooterLinkItem[];
};

export const eventFooterLinks: EventFooterLink[] = [
  {
    title: "Link",
    target: "_self",
    items: [
      {
        href: "/events#home",
        title: "Home",
      },
      {
        href: "/events#featured-events",
        title: "Events",
      },
      {
        href: "/events#categories",
        title: "Categories",
      },
      {
        href: "/events#faqs",
        title: "Faqs",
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
        href: "/events/privacy-policy",
        title: "Privacy Policy",
      },
      {
        href: "/events/terms-of-service",
        title: "Terms of Service",
      },
    ],
  },
  {
    title: "Social",
    target: "_blank",
    items: [
      {
        href: "https://www.facebook.com/profile.php?id=61574715519195",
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
