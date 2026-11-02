import { LucideIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

type ContactChannel = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  link: {
    title: string;
    href: string;
  };
};

const contactChannels: ContactChannel[] = [
  {
    id: "1",
    title: "Email us",
    description:
      "For inquiries or service information — we’re just an email away.",
    icon: MailIcon,
    link: {
      title: "info@adxps.com.au",
      href: "mailto:info@adxps.com.au",
    },
  },

  {
    id: "2",
    title: "Visit us",
    description: "Visit our office HQ — we’d love to meet you in person.",
    icon: MapPinIcon,
    link: {
      title: "View on Google Maps",
      href: "https://maps.app.goo.gl/aHE4bL8CC3L4wZja7",
    },
  },

  {
    id: "3",
    title: "Call us",
    description:
      "Prefer to talk directly? We’re available during business hours.",
    icon: PhoneIcon,
    link: {
      title: "+61 (02) 9059 8258",
      href: "tel:+61290598258",
    },
  },

  {
    id: "4",
    title: "Chat on Whatsapp",
    description: "Need quick answers? Message us on WhatsApp.",
    icon: MailIcon,
    link: {
      title: "Connect now",
      href: "https://wa.me/61290598258",
    },
  },
];

export { contactChannels };
