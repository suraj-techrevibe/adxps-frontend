import { JSX } from "react";

import { IconProps, Icons } from "@workspace/ui/components/icons";

type Service = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  link: string;
  imageUrl: string;
  icon: (props: IconProps) => JSX.Element;
  buttons: {
    primary: {
      name: string;
      link: string;
    };
    secondary?: {
      name: string;
      link: string;
    };
  };
  radarClassName: string;
  radarBlinkDelay: string;
};

const services: Service[] = [
  {
    id: "service-1",
    title: "Travel & Bookings",
    subtitle:
      "Enjoy smooth and hassle-free travel bookings with personalized support.",
    description:
      "We take the stress out of travel by offering end-to-end booking solutions. Whether you're planning a holiday, a business trip, or a family visit abroad, we handle everything from flight reservations and hotel accommodations to visa assistance and travel insurance.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNoxl7Oviw06ayiHzsGNLgkSAWeVB7FMhR9xXn",
    link: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL!,
    icon: Icons.travelAndBooking,
    buttons: {
      primary: {
        name: "Book flight",
        link: `${process.env.NEXT_PUBLIC_DOMAIN_TRAVEL}/book-flight`,
      },
      secondary: {
        name: "Learn more",
        link: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL!,
      },
    },
    radarClassName: "right-16 sm:right-24 bottom-6",
    radarBlinkDelay: "5.75s",
  },

  {
    id: "service-2",
    title: "Education & Visa",
    subtitle:
      "Get professional advice and strategic solutions to help you grow.",
    description:
      "We provide expert consultation for students and professionals who aspire to study or work overseas. From helping you choose the right course and university to assisting with application processes, visa documentation, and interview preparation—we guide you every step of the way.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNar82CNjcbDRNwdhsYeLSMWQ3ml0Auy465j8o",
    link: process.env.NEXT_PUBLIC_DOMAIN_CONSULT!,
    icon: Icons.educationAndVisa,
    buttons: {
      primary: {
        name: "Connect now",
        link: `${process.env.NEXT_PUBLIC_DOMAIN_CONSULT}/book-appointment`,
      },
      secondary: {
        name: "Learn more",
        link: process.env.NEXT_PUBLIC_DOMAIN_CONSULT!,
      },
    },
    radarClassName: "left-16 sm:left-24 bottom-6",
    radarBlinkDelay: "9.5s",
  },

  {
    id: "service-3",
    title: "Taxation & Finance",
    subtitle: "Navigate complex tax and finance matters with expert guidance.",
    description:
      "Navigating tax systems can be complicated, but we make it easy. Our tax professionals assist individuals and businesses in filing accurate and timely tax returns, maximizing eligible deductions, and ensuring full compliance with local regulations.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNpYRz8hSPrBJ5L9bXw2ZNPGMSktHWFURKhz7n",
    link: process.env.NEXT_PUBLIC_DOMAIN_TAX!,
    icon: Icons.taxAndFinance,
    buttons: {
      primary: {
        name: "Get a callback",
        link: `${process.env.NEXT_PUBLIC_DOMAIN_TAX}/book-expert`,
      },
      secondary: {
        name: "Learn more",
        link: process.env.NEXT_PUBLIC_DOMAIN_TAX!,
      },
    },
    radarClassName: "right-10 bottom-28 sm:bottom-40",
    radarBlinkDelay: "7s",
  },

  {
    id: "service-4",
    title: "Remittance",
    subtitle:
      "Send and receive funds worldwide with fast, secure, and affordable remittance services.",
    description:
      "We provide secure, fast, and affordable international money transfer services. Whether you're sending money to family, paying tuition fees abroad, or managing overseas business transactions, our remittance solutions ensure your funds arrive safely and promptly.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNDUtGN8bKS34zhdZkA1wNaIfbFTYpsRVrmiXo",
    link: process.env.NEXT_PUBLIC_DOMAIN_REMIT!,
    icon: Icons.remitAndTransfer,
    buttons: {
      primary: {
        name: "Learn more",
        link: process.env.NEXT_PUBLIC_DOMAIN_REMIT!,
      },
    },
    radarClassName: "left-10 bottom-28 sm:bottom-40",
    radarBlinkDelay: "8.25s",
  },

  {
    id: "service-5",
    title: "Events",
    subtitle:
      "Navigate complex tax landscapes with professional guidance and support.",
    description:
      "From small private gatherings to large-scale corporate functions, we offer professional event planning and booking services. Our team handles venue selection, logistics, vendor coordination, and on-site management to ensure your event runs smoothly.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNie3PhO53nVFOhsvYN42DwPzCAZWITc0m5rSK",
    link: process.env.NEXT_PUBLIC_DOMAIN_EVENT!,
    icon: Icons.eventBooking,
    buttons: {
      primary: {
        name: "Explore now",
        link: process.env.NEXT_PUBLIC_DOMAIN_EVENT!,
      },
    },
    radarClassName: "right-28 sm:right-44 bottom-20 sm:bottom-32",
    radarBlinkDelay: "6.25s",
  },

  {
    id: "service-6",
    title: "IT Solutions",
    subtitle:
      "Strengthen your online presence and operations with tech-driven services.",
    description:
      "In today’s digital world, we help individuals and businesses stay ahead through innovative IT solutions. Our services include website design and development, custom software applications, e-commerce platforms, system maintenance, and tech consultancy.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNiStyEQ53nVFOhsvYN42DwPzCAZWITc0m5rSK",
    link: process.env.NEXT_PUBLIC_DOMAIN_IT!,
    icon: Icons.itSolution,
    buttons: {
      primary: {
        name: "Learn more",
        link: process.env.NEXT_PUBLIC_DOMAIN_IT!,
      },
    },
    radarClassName: "left-28 sm:left-44 bottom-20 sm:bottom-32",
    radarBlinkDelay: "9s",
  },
];

export { services };
