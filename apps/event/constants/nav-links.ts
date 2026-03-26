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
  { title: "HOME", href: "/#home" },

  {
    title: "PLAN EVENTS",
    href: "/#plan-events"
  },

  {
    title: "EVENTS", href: "/#events",
    subItems: [
      { title: "WEDDING", href: "/#wedding" },
      { title: "BIRTHDAY", href: "/#birthday" },
      { title: "CORPORATE – SMALL SCALE", href: "/#small" },
      { title: "CORPORATE – LARGE SCALE", href: "/#large" },
    ],
  },
  { title: "CONTACT US", href: "/#contact-us" },
  { title: "FAQ", href: "/#faqs" },
];