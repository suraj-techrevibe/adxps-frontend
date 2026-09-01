import type { LucideIcon } from "lucide-react";
import { DollarSign, UserCheck, Home, ScrollText } from "lucide-react";

// --- RPL Benefits (Hero section) ---
export interface RplBenefit {
  id: string;
  icon: string;
  iconBg: string;
  iconBorder: string;
  title: string;
  description: string;
}

export const rplBenefits: RplBenefit[] = [
  {
    id: "1",
    icon: "📈",
    iconBg: "bg-[#2a2118]",
    iconBorder: "border-[#7bc36f]/40",
    title: "Pathway to PR",
    description: "A fast-track route toward Permanent Residency in Australia.",
  },
  {
    id: "2",
    icon: "🚀",
    iconBg: "bg-[#18202e]",
    iconBorder: "border-[#4d8fe0]/40",
    title: "Fast Track",
    description: "Accelerate your career advancement without lengthy study.",
  },
  {
    id: "3",
    icon: "💰",
    iconBg: "bg-[#182219]",
    iconBorder: "border-[#5bb35a]/40",
    title: "Higher Wages",
    description: "Demonstrate your skills for increased earning potential.",
  },
  {
    id: "4",
    icon: "🤝",
    iconBg: "bg-[#1c1a3a]",
    iconBorder: "border-[#e8a94e]/40",
    title: "Career Opportunities",
    description: "Unlock a wider range of job roles and promotions.",
  },
];

// --- RPL Steps (Simple Steps section) ---
export interface RplStep {
  id: string;
  number: number;
  title: string;
  description: string;
}

export const rplSteps: RplStep[] = [
  {
    id: "1",
    number: 1,
    title: "Evidence gathering",
    description:
      "Résumé, references, payslips, photos of work completed, prior certificates and any relevant training records.",
  },
  {
    id: "2",
    number: 2,
    title: "Skills mapping",
    description:
      "Your evidence is mapped against the specific units of competency in the qualification's training package.",
  },
  {
    id: "3",
    number: 3,
    title: "Assessment",
    description:
      "The RTO assessor may request a interview, practical demonstration, or further documentation to confirm competency.",
  },
  {
    id: "4",
    number: 4,
    title: "Certification issued",
    description:
      "Where competency is confirmed, the RTO issues a nationally recognised qualification under the Australian Qualifications Framework.",
  },
];

// --- RPL Works Benefits (How RPL Works section) ---
export interface RplWorksBenefit {
  id: string;
  icon: LucideIcon;
  iconGradient: string;
  title: string;
  description: string;
}

export const rplWorksBenefits: RplWorksBenefit[] = [
  {
    id: "1",
    icon: DollarSign,
    iconGradient: "from-[#f0c987] to-[#d97f2c]",
    title: "Saving You Time And Money",
    description:
      "RPL recognizes your skills, reducing study time and costs for faster qualifications.",
  },
  {
    id: "2",
    icon: UserCheck,
    iconGradient: "from-[#c97a3d] to-[#8a4a12]",
    title: "Improved Career Prospects",
    description:
      "RPL boosts your qualifications, opening doors to better job opportunities.",
  },
  {
    id: "3",
    icon: Home,
    iconGradient: "from-[#4b3f8a] to-[#241a4f]",
    title: "Help With Immigration And Visa Requirements",
    description:
      "RPL simplifies meeting visa and immigration criteria by validating your skills.",
  },
  {
    id: "4",
    icon: ScrollText,
    iconGradient: "from-[#a78bfa] to-[#5b3fd9]",
    title: "Meeting Relevant Industry & Licensing Requirements",
    description:
      "RPL ensures your skills align with industry and licensing standards.",
  },
];

// --- RPL Pathways (Pathways section) ---
export interface PathwayItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export const rplPathways: PathwayItem[] = [
  {
    id: "1",
    title: "Certificate III",
    description:
      "Entry-level trade and service qualifications — common in hospitality, construction, aged care and retail.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
  },
  {
    id: "2",
    title: "Certificate IV",
    description:
      "Entry-level trade and service qualifications — common in hospitality, construction, aged care and retail.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
  },
  {
    id: "3",
    title: "Diploma / Advanced Diploma",
    description:
      "Entry-level trade and service qualifications — common in hospitality, construction, aged care and retail.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
  },
  {
    id: "4",
    title: "Health & Community Services",
    description:
      "Entry-level trade and service qualifications — common in hospitality, construction, aged care and retail.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
  },
  {
    id: "5",
    title: "Certificate IV",
    description:
      "Entry-level trade and service qualifications — common in hospitality, construction, aged care and retail.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
  },
  {
    id: "6",
    title: "Diploma / Advanced Diploma",
    description:
      "Entry-level trade and service qualifications — common in hospitality, construction, aged care and retail.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
  },
];

// --- Visa Process Steps ---
export interface VisaProcessStep {
  id: string;
  number: number;
  title: string;
}

export const visaProcessSteps: VisaProcessStep[] = [
  { id: "1", number: 1, title: "Submit Your USI Number" },
  { id: "2", number: 2, title: "Upload Your Updated Resume" },
  { id: "3", number: 3, title: "Provide Visa Proof" },
  { id: "4", number: 4, title: "Complete 100 Points of ID Verification" },
];
