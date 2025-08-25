type TravelFooterLinkItem = {
  title: string;
  href: string;
};

type TravelFooterLink = {
  title: string;
  target: string;
  items: TravelFooterLinkItem[];
};

export const travelFooterLinks: TravelFooterLink[] = [
  {
    title: "Link",
    target: "_self",
    items: [
      {
        href: "/travel#home",
        title: "Home",
      },
      {
        href: "/travel#how-to-book",
        title: "How to book?",
      },
      {
        href: "/travel#hot-flight-deals",
        title: "Flights",
      },
      {
        href: "/travel#packages",
        title: "Packages",
      },
      {
        href: "/travel#visa-assistance",
        title: "Visa",
      },
      {
        href: "/travel#health-insurance",
        title: "Insurance",
      },
      {
        href: "/travel#faqs",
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
        href: "/travel/privacy-policy",
        title: "Privacy Policy",
      },
      {
        href: "/travel/terms-of-service",
        title: "Terms of Service",
      },
    ],
  },
  {
    title: "Social",
    target: "_blank",
    items: [
      {
        href: "https://www.facebook.com/profile.php?id=61574960126561",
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
