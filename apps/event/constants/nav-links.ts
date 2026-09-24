export type SubItem = {
  title: string;
  href: string;
};

export type NavItem = {
  title: string;
  href: string;
  subItems?: SubItem[];
};

export const navLinks: NavItem[] = [
  { title: "Home", href: "/#home" },

  {
    title: "Plan Events",
    href: "/#plan-events"
  },

  {
    title: "Events", href: "/#events",
  },

  { title: "Contact Us", href: "/#contact-us" },

  { title: "FAQ", href: "/#faqs" },
];