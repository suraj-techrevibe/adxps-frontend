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
    href: "/visa-services",
    title: "Visa Services",
  },
  {
    href: "/#education",
    title: "Education",
  },
  {
    href: "/#rpl-assessment",
    title: "RPL Assessment",
  },
  {
    href: "/#insurance",
    title: "Insurance",
  },
  {
    href: "/#appeals",
    title: "Appeals",
  },
  {
    href: "/#financial-guidance",
    title: "Financial Guidance",
  },
];