type ConsultNavLinkSubItem = {
  title: string;
  href: string;
};

type ConsultNavLinkItem = {
  href: string;
  title: string;
  subItems?: ConsultNavLinkSubItem[];
};

export const consultNavLinks: ConsultNavLinkItem[] = [
  {
    href: "/consult#home",
    title: "Home",
  },
  {
    href: "/consult#services",
    title: "Services",
    subItems: [
      {
        title: "College Admissions",
        href: "/consult/college-admissions",
      },
      {
        title: "Education Counselling",
        href: "/consult/education-counselling",
      },
      {
        title: "Migration Counselling",
        href: "/consult/migration-counselling",
      },
      {
        title: "Professional Year",
        href: "/consult/professional-year",
      },
      {
        title: "PTE Preparation",
        href: "/consult/pte-preparation",
      },
      {
        title: "Health Cover",
        href: "/consult/health-cover",
      },
    ],
  },
  {
    href: "/consult#visas",
    title: "Visas",
    subItems: [
      {
        title: "Student Visa",
        href: "/consult/student-visa",
      },
      {
        title: "Temporary Graduate Visa",
        href: "/consult/student-visa",
      },
      {
        title: "Permanent Residency Visa",
        href: "/consult/permanent-residency-visa",
      },
      {
        title: "Partner Visa",
        href: "/consult/partner-visa",
      },
      {
        title: "Visitor Visa",
        href: "/consult/visitor-visa",
      },
      {
        title: "Skilled Regional Visa",
        href: "/consult/visitor-visa",
      },
      {
        title: "Skilled Nominated Visa",
        href: "/consult/visitor-visa",
      },
    ],
  },
  {
    href: "/consult#faqs",
    title: "FAQs",
  },
];
