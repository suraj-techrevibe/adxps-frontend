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
    title: "Link",
    target: "_self",
    items: [
      {
        href: "/#home",
        title: "Home",
      },
      {
        href: "/#how-to-book",
        title: "How to book?",
      },
      {
        href: "/#hot-flight-deals",
        title: "Flights",
      },
      {
        href: "/#packages",
        title: "Packages",
      },
      {
        href: "/#visa-assistance",
        title: "Visa",
      },
      {
        href: "/#health-insurance",
        title: "Insurance",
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

export { footerLinks };
