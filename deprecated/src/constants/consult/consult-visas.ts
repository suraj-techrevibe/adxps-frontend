import {
  BookOpenCheckIcon,
  BriefcaseIcon,
  GlobeIcon,
  HeartHandshakeIcon,
  LandmarkIcon,
  LucideIcon,
  MapPinIcon,
  PlaneIcon,
} from "lucide-react";

type ConsultVisa = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export const consultVisas: ConsultVisa[] = [
  {
    id: "1",
    title: "Student Visa",
    description:
      "Apply to study in Australia with expert guidance on university selection, visa processing, and required documentation.",
    href: "/consult/student-visa",
    icon: BookOpenCheckIcon,
  },
  {
    id: "2",
    title: "Temporary Graduate Visa",
    description:
      "Stay in Australia after graduation to gain practical work experience and take the next step toward permanent residency.",
    href: "/consult/temporary-graduate-visa",
    icon: BriefcaseIcon,
  },
  {
    id: "3",
    title: "Permanent Residency Visa",
    description:
      "Get complete assistance for your PR journey, including skilled migration pathways and visa application support.",
    href: "/consult/permanent-residency-visa",
    icon: LandmarkIcon,
  },
  {
    id: "4",
    title: "Partner Visa",
    description:
      "Reunite with your loved one in Australia. We help you apply for a partner visa with expert documentation and legal guidance.",
    href: "/consult/partner-visa",
    icon: HeartHandshakeIcon,
  },
  {
    id: "5",
    title: "Visitor Visa",
    description:
      "Planning a trip to Australia? We help you apply for visitor visas for tourism, family visits, or short-term business travel.",
    href: "/consult/visitor-visa",
    icon: PlaneIcon,
  },
  {
    id: "6",
    title: "Skilled Regional Visa",
    description:
      "Live and work in designated regional areas of Australia. We assist with eligibility checks and complete visa application support.",
    href: "/consult/skilled-regional-visa",
    icon: MapPinIcon,
  },
  {
    id: "7",
    title: "Skilled Nominated Visa",
    description:
      "Secure a state-nominated visa with our help—from skill assessments to sponsorship and final lodgement.",
    href: "/consult/skilled-nominated-visa",
    icon: GlobeIcon,
  },
];
