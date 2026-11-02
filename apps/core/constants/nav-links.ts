type NavLinkSubItem = {
  title: string;
  description: string;
  href: string;
};

type NavLinkItem = {
  href: string;
  title: string;
  subItems?: NavLinkSubItem[];
};

const navLinks: NavLinkItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Services",
    href: "/services",
    subItems: [
      {
        title: "Travel & Bookings",
        description:
          "Hassle-free travel planning, flight bookings, and personalized itinerary support.",
        href: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL!,
      },
      {
        title: "Education & Visa",
        description:
          "Expert guidance for students looking to pursue education or careers overseas.",
        href: process.env.NEXT_PUBLIC_DOMAIN_CONSULT!,
      },
      {
        title: "Taxation & Finance",
        description:
          "Accurate and timely tax return filing to help you maximize your refunds.",
        href: process.env.NEXT_PUBLIC_DOMAIN_TAX!,
      },
      {
        title: "Remittance",
        description:
          "Fast, secure, and reliable international money transfer solutions.",
        href: process.env.NEXT_PUBLIC_DOMAIN_REMIT!,
      },
      {
        title: "Events",
        description:
          "Easy access to tickets for shows, festivals, and other major events.",
        href: process.env.NEXT_PUBLIC_DOMAIN_EVENT!,
      },
      {
        title: "IT Solutions",
        description:
          "Smart digital solutions tailored to your business or personal needs.",
        href: process.env.NEXT_PUBLIC_DOMAIN_IT!,
      },
    ],
  },
  {
    href: "/team",
    title: "Team",
  },
  {
    href: "/careers",
    title: "Career",
  },
  {
    href: "/faqs",
    title: "FAQs",
  },
];

export { navLinks };
