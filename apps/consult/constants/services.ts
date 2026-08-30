import {
  BriefcaseBusinessIcon,
  FilePenLineIcon,
  GraduationCapIcon,
  HeartPulseIcon,
  LucideIcon,
  ScrollTextIcon,
  UniversityIcon,
} from "lucide-react";

type Service = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  imageUrl: string;
  actionLabel?: string;
};

/*
 * Existing services are kept because they are used by
 * the service pages, service side navigation and sitemap.
 */
export const services: Service[] = [
  {
    id: "1",
    title: "College Admissions",
    description:
      "Explore a world of educational opportunities with our expert guidance. We assist aspiring students in securing admissions to top colleges and universities.",
    href: "/college-admissions",
    icon: UniversityIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNFVUoeGGuRJ2F1rPgak79hdq8CYnljmcbx3p",
  },
  {
    id: "2",
    title: "Education Counselling",
    description:
      "We have best education counselors who offer you impartial and professional advice on your further education and migration.",
    href: "/education-counselling",
    icon: GraduationCapIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNedUuKBJZXQDdt2ifGUyj0MgY3OKR5PxaTS9b",
  },
  {
    id: "3",
    title: "Migration Counselling",
    description:
      "Our Registered Migration Agents will help you in your visa and documentation process to migrate for study, work, and travel.",
    href: "/migration-counselling",
    icon: ScrollTextIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNYyYlWISu47B0RTPyAwMgDlr2jQiShVJKxkfd",
  },
  {
    id: "4",
    title: "Professional Year",
    description:
      "Join a Professional Year program to learn Australian work culture. Students can get practical industry experience, enhance their skills, and improve their chances of permanent residency.",
    href: "/professional-year",
    icon: BriefcaseBusinessIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN9rTRlHyW2CoNT5yhv0gxuf4bJkHSnsVOAdpt",
  },
  {
    id: "5",
    title: "PTE/NAATI Preparation",
    description:
      "Prepare and excel in English proficiency tests with our specialized PTE (Pearson Test of English) and NAATI preparation services.",
    href: "/pte-preparation",
    icon: FilePenLineIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN6ptCpxRhl2NWvpuy8BZqLEc0TtDxz9fgi1R7",
  },
  {
    id: "6",
    title: "Health Cover",
    description:
      "Stay protected with our comprehensive health cover solutions designed for international students and migrants in Australia.",
    href: "/health-cover",
    icon: HeartPulseIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNjbwuVQCY8I2r4eVwQt3CT6AnWdkPO7LsHvNu",
  },
];

/*
 * Services displayed on the redesigned AD Consult landing page.
 * These are kept separate from the existing services so that the
 * current service pages and navigation continue to work.
 */
export const landingServices: Service[] = [
  {
    id: "education",
    title: "Education & Admission",
    description:
      "Course search and application support for bachelor's, master's, diploma and certificate programs, plus CoE processing.",
    href: "/college-admissions",
    icon: GraduationCapIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNFVUoeGGuRJ2F1rPgak79hdq8CYnljmcbx3p",
    actionLabel: "View course costs",
  },
  {
    id: "visa-services",
    title: "Visa Services",
    description:
      "Eligibility checks, document preparation and lodgement for student, visitor, graduate and skilled visa pathways.",
    href: "/visa-services",
    icon: ScrollTextIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNYyYlWISu47B0RTPyAwMgDlr2jQiShVJKxkfd",
    actionLabel: "View visa types & fees",
  },
  {
    id: "rpl-assessment",
    title: "RPL Assessment",
    description:
      "Recognition of Prior Learning pathway to an RTO-issued, nationally recognised qualification based on your work experience.",
    href: "/#rpl-assessment",
    icon: FilePenLineIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN6ptCpxRhl2NWvpuy8BZqLEc0TtDxz9fgi1R7",
    actionLabel: "Check RPL eligibility",
  },
  {
    id: "insurance",
    title: "Insurance Services",
    description:
      "OSHC and OVHC health cover arranged alongside other insurance support for your study and visa journey.",
    href: "/health-cover",
    icon: HeartPulseIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNjbwuVQCY8I2r4eVwQt3CT6AnWdkPO7LsHvNu",
    actionLabel: "Compare cover",
  },
  {
    id: "appeals",
    title: "Visa Refusal & Appeals",
    description:
      "Case review and Administrative Review Tribunal application support if a visa has been refused or cancelled.",
    href: "/#appeals",
    icon: UniversityIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNedUuKBJZXQDdt2ifGUyj0MgY3OKR5PxaTS9b",
    actionLabel: "Get a case review",
  },
  {
    id: "financial-guidance",
    title: "Financial Guidance",
    description:
      "Consultation on proof-of-funds evidence, savings, education loans and sponsor finances to meet visa requirements.",
    href: "/#financial-guidance",
    icon: BriefcaseBusinessIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN9rTRlHyW2CoNT5yhv0gxuf4bJkHSnsVOAdpt",
    actionLabel: "Understand fund requirements",
  },
];