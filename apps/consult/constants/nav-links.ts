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
    href: "/#home",
    title: "Home",
  },
  {
    href: "/#services",
    title: "Services",
    subItems: [
      {
        title: "College Admissions",
        href: "/college-admissions",
      },
      {
        title: "Education Counselling",
        href: "/education-counselling",
      },
      {
        title: "Migration Counselling",
        href: "/migration-counselling",
      },
      {
        title: "Professional Year",
        href: "/professional-year",
      },
      {
        title: "PTE Preparation",
        href: "/pte-preparation",
      },
      {
        title: "Health Cover",
        href: "/health-cover",
      },
    ],
  },
  {
    href: "/#visas",
    title: "Visas",
    subItems: [
      {
        title: "Student Visa",
        href: "/student-visa",
      },
      {
        title: "Temporary Graduate Visa",
        href: "/student-visa",
      },
      {
        title: "Permanent Residency Visa",
        href: "/permanent-residency-visa",
      },
      {
        title: "Partner Visa",
        href: "/partner-visa",
      },
      {
        title: "Visitor Visa",
        href: "/visitor-visa",
      },
      {
        title: "Skilled Regional Visa",
        href: "/visitor-visa",
      },
      {
        title: "Skilled Nominated Visa",
        href: "/visitor-visa",
      },
    ],
  },
  {
    href: "/#faqs",
    title: "FAQs",
  },
];
