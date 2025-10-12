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
        href: "/#home",
      },
      {
        href: "/#about",
        title: "About",
      },
      {
        href: "/#services",
        title: "Services",
      },
      {
        href: "/#trusted-partners",
        title: "Partners",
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
        href: "/behind-the-scene",
        title: "Behind the Scene",
      },
      {
        href: "/careers",
        title: "Careers",
      },
    ],
  },
  {
    title: "Legal",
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
        href: "https://www.facebook.com/profile.php?id=61566429634527",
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
