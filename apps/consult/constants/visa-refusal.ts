import type { LucideIcon } from "lucide-react";
import {
  Users,
  PlaneTakeoff,
  UserRound,
  GraduationCap,
  Box,
  Lightbulb,
  FileX,
  Undo2,
  PenSquare,
  Gavel,
} from "lucide-react";

// --- Refusal Timeline ---
export interface RefusalTimelineItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: "pink" | "orange";
}

export const refusalTimeline: RefusalTimelineItem[] = [
  {
    id: "1",
    icon: "📅",
    title: "Day 0",
    description: "Refusal decision received",
    color: "pink",
  },
  {
    id: "2",
    icon: "⚡",
    title: "Immediately",
    description: "Contact Us — we assess your case urgently",
    color: "pink",
  },
  {
    id: "3",
    icon: "📋",
    title: "Within 28 Days",
    description: "ART review application must be lodged",
    color: "pink",
  },
  {
    id: "4",
    icon: "⏳",
    title: "While Waiting",
    description: "Bridging visa may allow you to stay in Australia",
    color: "orange",
  },
  {
    id: "5",
    icon: "🏛️",
    title: "ART Hearing",
    description: "We prepare your submission and represent you at the Tribunal",
    color: "orange",
  },
  {
    id: "6",
    icon: "✅",
    title: "Outcome",
    description: "ART can set aside the refusal and grant your visa",
    color: "orange",
  },
];

// --- ART Review Cases ---
export interface ArtReviewCase {
  id: string;
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  accent: {
    border: string;
    text: string;
    gradientFrom: string;
  };
}

export const artReviewCases: ArtReviewCase[] = [
  {
    id: "1",
    icon: Users,
    label: "PARTNER",
    title: "Partner Visa Refusals",
    description:
      "The most common ART review. Evidence of a genuine relationship that was not accepted by the Department — we build a stronger case with new evidence and compelling submissions.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
    imageSrc: "/images/visa-pathway-partner.png",
    accent: {
      border: "#ee8a26",
      text: "#ee8a26",
      gradientFrom: "#f3a94a",
    },
  },
  {
    id: "2",
    icon: PlaneTakeoff,
    label: "VISIT",
    title: "Visitor Visa Refusals",
    description:
      "Refused due to insufficient financial evidence, weak ties to home country, or genuine temporary entrant concerns. We address every refusal reason directly.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
    imageSrc: "/images/visa-pathway-visitor.png",
    accent: {
      border: "#2fae5b",
      text: "#2fae5b",
      gradientFrom: "#4fd07a",
    },
  },
  {
    id: "3",
    icon: UserRound,
    label: "CHARACTER",
    title: "Character Cancellations",
    description:
      "Visa cancelled on character grounds (Section 501). Highly complex. We prepare detailed representations and attend Tribunal hearings to argue your case.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
    imageSrc: "/images/visa-pathway-temporary-graduate.png",
    accent: {
      border: "#8a1f2b",
      text: "#8a1f2b",
      gradientFrom: "#e0566a",
    },
  },
  {
    id: "4",
    icon: GraduationCap,
    label: "STUDY",
    title: "Student Visa Cancellations",
    description:
      "Cancelled for non-attendance, failure to comply with conditions, or GTE assessment concerns. We prepare review applications urgently.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
    imageSrc: "/images/visa-pathway-student.png",
    accent: {
      border: "#ee8a26",
      text: "#ee8a26",
      gradientFrom: "#f3a94a",
    },
  },
  {
    id: "5",
    icon: Box,
    label: "SPONSOR",
    title: "Sponsor Cancellations",
    description:
      "Employer sponsor sanctions or nominee visa cancellations. We represent both sponsors and visa holders at the ART.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
    imageSrc: "/images/visa-pathway-skilled-nominated.png",
    accent: {
      border: "#6a5ce0",
      text: "#6a5ce0",
      gradientFrom: "#8b7cf6",
    },
  },
  {
    id: "6",
    icon: Lightbulb,
    label: "SKILL",
    title: "Skilled Visa Refusals",
    description:
      "Skills assessment issues, occupation list changes, or ineligibility findings. We identify grounds for review and prepare technical submissions.",
    ctaLabel: "Enquiry now",
    ctaHref: "#",
    imageSrc: "/images/visa-pathway-skilled-independent.png",
    accent: {
      border: "#2fae5b",
      text: "#2fae5b",
      gradientFrom: "#4fd07a",
    },
  },
];

// --- Visa Category Items ---
export interface VisaCategoryItem {
  id: string;
  icon: LucideIcon;
  iconGradient: string;
  title: string;
  description: string;
}

export const visaCategoryItems: VisaCategoryItem[] = [
  {
    id: "1",
    icon: FileX,
    iconGradient: "from-[#f0c987] to-[#d97f2c]",
    title: "Visa Refusal",
    description:
      "Visa refused? Check your review rights and case strength with our expert assessment.",
  },
  {
    id: "2",
    icon: Undo2,
    iconGradient: "from-[#c97a3d] to-[#8a4a12]",
    title: "Visa Cancellation",
    description:
      "Visa cancelled? Act fast—strict deadlines apply. We assess your case and build the strongest defense.",
  },
  {
    id: "3",
    icon: PenSquare,
    iconGradient: "from-[#4b3f8a] to-[#241a4f]",
    title: "ART Review",
    description:
      "Study at world-class Australian universities with our streamlined student visa process.",
  },
  {
    id: "4",
    icon: Gavel,
    iconGradient: "from-[#a78bfa] to-[#5b3fd9]",
    title: "Judicial Review And Court Appeals",
    description:
      "Study at world-class Australian universities with our streamlined student visa process.",
  },
];

// --- Process Steps ---
export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: "1",
    number: 1,
    title: "Refusal review",
    description:
      "We read the refusal letter and identify exactly which criteria the Department found were not met.",
  },
  {
    id: "2",
    number: 2,
    title: "Options assessment",
    description:
      "We confirm whether ART review is available to you, the applicable deadline, and whether a fresh application is a better option.",
  },
  {
    id: "3",
    number: 3,
    title: "Evidence & submission",
    description:
      "Where review applies, we prepare submissions and additional evidence addressing the refusal grounds directly.",
  },
  {
    id: "4",
    number: 4,
    title: "Lodged & tracked",
    description:
      "The application is lodged with the ART within the deadline, and we track it through to a hearing or decision.",
  },
];
