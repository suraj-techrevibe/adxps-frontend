import {
  CalendarClockIcon,
  CircleDollarSignIcon,
  CoinsIcon,
  LightbulbIcon,
  LucideIcon,
  MessageSquareTextIcon,
  PlaneIcon,
} from "lucide-react";

type Service = {
  id: string;
  title: string;
  description: string;
  link: string;
  imageUrl: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    id: "1",
    title: "Financial & tax advisory",
    description:
      "Navigate complex tax and finance matters with expert guidance.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNpYRz8hSPrBJ5L9bXw2ZNPGMSktHWFURKhz7n",
    link: process.env.NEXT_PUBLIC_DOMAIN_TAX!,
    icon: CircleDollarSignIcon,
  },

  {
    id: "2",
    title: "Seamless travel booking service",
    description:
      "Enjoy smooth and hassle-free travel bookings with personalized support.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNoxl7Oviw06ayiHzsGNLgkSAWeVB7FMhR9xXn",
    link: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL!,
    icon: PlaneIcon,
  },

  {
    id: "3",
    title: "Event planning & booking",
    description:
      "Navigate complex tax landscapes with professional guidance and support.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNie3PhO53nVFOhsvYN42DwPzCAZWITc0m5rSK",
    link: process.env.NEXT_PUBLIC_DOMAIN_EVENT!,
    icon: CalendarClockIcon,
  },

  {
    id: "4",
    title: "Business & career consultancy",
    description:
      "Get professional advice and strategic solutions to help you grow.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNar82CNjcbDRNwdhsYeLSMWQ3ml0Auy465j8o",
    link: process.env.NEXT_PUBLIC_DOMAIN_CONSULT!,
    icon: MessageSquareTextIcon,
  },

  {
    id: "5",
    title: "Secure money transfer",
    description:
      "Send and receive funds worldwide with fast, secure, and affordable remittance services.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNDUtGN8bKS34zhdZkA1wNaIfbFTYpsRVrmiXo",
    link: process.env.NEXT_PUBLIC_DOMAIN_REMIT!,
    icon: CoinsIcon,
  },

  {
    id: "6",
    title: "Hardware & software solution",
    description:
      "Strengthen your online presence and operations with tech-driven services.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNiStyEQ53nVFOhsvYN42DwPzCAZWITc0m5rSK",
    link: process.env.NEXT_PUBLIC_DOMAIN_IT!,
    icon: LightbulbIcon,
  },
];

export { services };
