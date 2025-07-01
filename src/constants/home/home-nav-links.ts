type HomeNavLinkSubItem = {
  title: string;
  description: string;
  href: string;
};

type HomeNavLinkItem = {
  href: string;
  title: string;
  subItems?: HomeNavLinkSubItem[];
};

export const homeNavLinks: HomeNavLinkItem[] = [
  {
    href: "#home",
    title: "Home",
  },
  {
    href: "#about",
    title: "About",
  },
  {
    href: "#services",
    title: "Services",
    subItems: [
      {
        title: "Travel & Bookings",
        description:
          "Hassle-free travel planning, flight bookings, and personalized itinerary support.",
        href: "/travel",
      },
      {
        title: "Education & Visa",
        description:
          "Expert guidance for students looking to pursue education or careers overseas.",
        href: "/consult",
      },
      {
        title: "Taxation & Finance",
        description:
          "Accurate and timely tax return filing to help you maximize your refunds.",
        href: "/taxation",
      },
      {
        title: "Remittance",
        description:
          "Fast, secure, and reliable international money transfer solutions.",
        href: "https://adremit.com.au",
      },
      {
        title: "Events",
        description:
          "Easy access to tickets for shows, festivals, and other major events.",
        href: "/events",
      },
      {
        title: "IT Solutions",
        description:
          "Smart digital solutions tailored to your business or personal needs.",
        href: "/it-solutions",
      },
    ],
  },
  {
    href: "#trusted-partners",
    title: "Trusted Partners",
  },
  {
    href: "#faqs",
    title: "FAQs",
  },
];
