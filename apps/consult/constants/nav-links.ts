type NavLinkSubItem = {
  title: string;
  href: string;
};

type NavLinkItem = {
  href: string;
  title: string;
  subItems?: NavLinkSubItem[];
};

export const navLinks: NavLinkItem[] = [
  {
    href: "/",
    title: "Home",
  },
  {
    href: "/visa-services",
    title: "Visa Services",
  },
  {
    href: "/education",
    title: "Education",
  },
  {
    href: "/rpl-assessment",
    title: "RPL Assessment",
  },
  {
    href: "/finance-planning",
    title: "Finance Planning",
  },
  {
    href: "/visa-refusal",
    title: "Visa Refusal",
  },
  {
    href: "/health-cover",
    title: "Insurance",
  },
];