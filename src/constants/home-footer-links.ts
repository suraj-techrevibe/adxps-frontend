type HomeFooterLinkItem = {
  title: string;
  href: string;
};

type HomeFooterLink = {
  title: string;
  target: string;
  items: HomeFooterLinkItem[];
};

export const homeFooterLinks: HomeFooterLink[] = [
  {
    title: "Link",
    target: "_self",
    items: [
      {
        title: "Home",
        href: "/",
      },
      // {
      //   href: "/about",
      //   title: "About",
      // },
      {
        href: "/services",
        title: "Services",
      },
      {
        href: "/faqs",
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
