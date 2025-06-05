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
        href: "/travel#top-destinations",
        title: "Destinations",
      },
      {
        href: "/travel#how-to-book",
        title: "How to book?",
      },
      {
        href: "/travel#testimonials",
        title: "Testimonials",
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
