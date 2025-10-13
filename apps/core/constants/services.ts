type Service = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: {
    url: string;
    target: string;
  };
  buttons: {
    primary: {
      name: string;
      href: string;
      target: string;
    };
    secondary?: {
      name: string;
      href: string;
      target: string;
    };
  };
};

const services: Service[] = [
  {
    id: "1",
    title: "Travel & Bookings",
    description:
      "We take the stress out of travel by offering end-to-end booking solutions. Whether you're planning a holiday, a business trip, or a family visit abroad, we handle everything from flight reservations and hotel accommodations to visa assistance and travel insurance. Our personalized itineraries ensure you enjoy a seamless and memorable travel experience tailored to your needs and budget.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNoxl7Oviw06ayiHzsGNLgkSAWeVB7FMhR9xXn",
    link: {
      url: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL!,
      target: "_self",
    },
    buttons: {
      primary: {
        name: "Book flight",
        href: `${process.env.NEXT_PUBLIC_DOMAIN_TRAVEL}/travel/book-flight`,
        target: "_self",
      },
      secondary: {
        name: "Explore packages",
        href: `${process.env.NEXT_PUBLIC_DOMAIN_TRAVEL}/travel#top-destinations`,
        target: "_self",
      },
    },
  },
  {
    id: "2",
    title: "Education & Visa",
    description:
      "We provide expert consultation for students and professionals who aspire to study or work overseas. From helping you choose the right course and university to assisting with application processes, visa documentation, and interview preparation—we guide you every step of the way. For job seekers, we offer career counseling, CV refinement, and connections with trusted international recruitment agencies to help you launch a global career.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNar82CNjcbDRNwdhsYeLSMWQ3ml0Auy465j8o",
    link: {
      url: process.env.NEXT_PUBLIC_DOMAIN_CONSULT!,
      target: "_self",
    },
    buttons: {
      primary: {
        name: "Connect to expert",
        href: `${process.env.NEXT_PUBLIC_DOMAIN_CONSULT}/book-appointment`,
        target: "_self",
      },
      secondary: {
        name: "Learn more",
        href: process.env.NEXT_PUBLIC_DOMAIN_CONSULT!,
        target: "_self",
      },
    },
  },
  {
    id: "3",
    title: "Taxation & Finance",
    description:
      "Navigating tax systems can be complicated, but we make it easy. Our tax professionals assist individuals and businesses in filing accurate and timely tax returns, maximizing eligible deductions, and ensuring full compliance with local regulations. Whether you're self-employed, employed, or managing a business, we offer tailored support to simplify your financial obligations and give you peace of mind.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNpYRz8hSPrBJ5L9bXw2ZNPGMSktHWFURKhz7n",
    link: {
      url: process.env.NEXT_PUBLIC_DOMAIN_TAX!,
      target: "_self",
    },
    buttons: {
      primary: {
        name: "Get a callback",
        href: `${process.env.NEXT_PUBLIC_DOMAIN_TAX}/book-expert`,
        target: "_self",
      },
      secondary: {
        name: "Learn more",
        href: process.env.NEXT_PUBLIC_DOMAIN_TAX!,
        target: "_self",
      },
    },
  },
  {
    id: "4",
    title: "Remittance",
    description:
      "We provide secure, fast, and affordable international money transfer services. Whether you're sending money to family, paying tuition fees abroad, or managing overseas business transactions, our remittance solutions ensure your funds arrive safely and promptly. We partner with reliable financial networks to offer competitive exchange rates and minimal transfer fees.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNDUtGN8bKS34zhdZkA1wNaIfbFTYpsRVrmiXo",
    link: {
      url: process.env.NEXT_PUBLIC_DOMAIN_REMIT!,
      target: "_self",
    },
    buttons: {
      primary: {
        name: "Learn more",
        href: process.env.NEXT_PUBLIC_DOMAIN_REMIT!,
        target: "_self",
      },
    },
  },
  {
    id: "5",
    title: "Events",
    description:
      "From small private gatherings to large-scale corporate functions, we offer professional event planning and booking services. Our team handles venue selection, logistics, vendor coordination, and on-site management to ensure your event runs smoothly. Whether it’s a wedding, seminar, product launch, or community event—we turn your vision into a flawless reality.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNie3PhO53nVFOhsvYN42DwPzCAZWITc0m5rSK",
    link: {
      url: process.env.NEXT_PUBLIC_DOMAIN_EVENT!,
      target: "_self",
    },
    buttons: {
      primary: {
        name: "Explore now",
        href: process.env.NEXT_PUBLIC_DOMAIN_EVENT!,
        target: "_self",
      },
    },
  },
  {
    id: "6",
    title: "IT Solutions",
    description:
      "In today’s digital world, we help individuals and businesses stay ahead through innovative IT solutions. Our services include website design and development, custom software applications, e-commerce platforms, system maintenance, and tech consultancy. Whether you’re starting a new venture or upgrading your current systems, we provide the tools and expertise to help you succeed online and offline.",
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNiStyEQ53nVFOhsvYN42DwPzCAZWITc0m5rSK",
    link: {
      url: process.env.NEXT_PUBLIC_DOMAIN_IT!,
      target: "_self",
    },
    buttons: {
      primary: {
        name: "Learn more",
        href: process.env.NEXT_PUBLIC_DOMAIN_IT!,
        target: "_blank",
      },
    },
  },
];

export { services };
