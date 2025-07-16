import {
  BriefcaseBusinessIcon,
  FilePenLineIcon,
  GraduationCapIcon,
  HeartPulseIcon,
  LucideIcon,
  ScrollTextIcon,
  UniversityIcon,
} from "lucide-react";

type ConsultService = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  imageUrl: string;
};

export const consultServices: ConsultService[] = [
  {
    id: "1",
    title: "College Admissions",
    description:
      "Explore a world of educational opportunities with our expert guidance. We assist aspiring students in securing admissions to top colleges and universities.",
    href: "/consult/college-admissions",
    icon: UniversityIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNFVUoeGGuRJ2F1rPgak79hdq8CYnljmcbx3p",
  },
  {
    id: "2",
    title: "Education Counselling",
    description:
      "We have best education counselors who offer you impartial and professional advice on your further education and migration.",
    href: "/consult/education-counselling",
    icon: GraduationCapIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNedUuKBJZXQDdt2ifGUyj0MgY3OKR5PxaTS9b",
  },
  {
    id: "3",
    title: "Migration Counselling",
    description:
      "Our Registered Migration Agents will help you in your visa and documentation process to migrate for study, work, and travel.",
    href: "/consult/migration-counselling",
    icon: ScrollTextIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNYyYlWISu47B0RTPyAwMgDlr2jQiShVJKxkfd",
  },
  {
    id: "4",
    title: "Professional Year",
    description:
      "Join a Professional Year program to learn Australian work culture. Students can get practical industry experience, enhance their skills, and improve their chances of permanent residency.",
    href: "/consult/professional-year",
    icon: BriefcaseBusinessIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN9rTRlHyW2CoNT5yhv0gxuf4bJkHSnsVOAdpt",
  },
  {
    id: "5",
    title: "PTE/NAATI Preparation",
    description:
      "Prepare and excel in English proficiency tests with our specialized PTE (Pearson Test of English) and NAATI preparation services.",
    href: "/consult/pte-preparation",
    icon: FilePenLineIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN6ptCpxRhl2NWvpuy8BZqLEc0TtDxz9fgi1R7",
  },
  {
    id: "6",
    title: "Health Cover",
    description:
      "Stay protected with our comprehensive health cover solutions designed for international students and migrants in Australia.",
    href: "/consult/health-cover",
    icon: HeartPulseIcon,
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNjbwuVQCY8I2r4eVwQt3CT6AnWdkPO7LsHvNu",
  },
];
