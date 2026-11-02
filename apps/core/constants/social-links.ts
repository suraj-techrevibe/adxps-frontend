import { JSX } from "react";

import { IconProps, Icons } from "@workspace/ui/components/icons";

type PlacementType = "footer" | "team";

type SocialLink = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: (props: IconProps) => JSX.Element;
  placement: PlacementType[];
};

const socialLinks: SocialLink[] = [
  {
    id: "1",
    title: "Facebook",
    subtitle: "Follow our page",
    href: "https://www.facebook.com/profile.php?id=61566429634527",
    icon: Icons.facebook,
    placement: ["footer", "team"],
  },
  {
    id: "2",
    title: "Instagram",
    subtitle: "Follow us",
    href: "https://www.instagram.com/adxps.com.au/",
    icon: Icons.instagram,
    placement: ["footer", "team"],
  },
  {
    id: "3",
    title: "Tiktok",
    subtitle: "Follow us",
    href: "https://www.tiktok.com/@adxps_services",
    icon: Icons.tiktok,
    placement: ["footer", "team"],
  },
  {
    id: "4",
    title: "Linkedin",
    subtitle: "Follow our page",
    href: "https://www.linkedin.com/company/ad-express-services",
    icon: Icons.linkedin,
    placement: ["team"],
  },
  {
    id: "5",
    title: "Viber",
    subtitle: "Join our community",
    href: "https://invite.viber.com/?g2=AQApIbRk15amFlM5OaMhzk613wCJ03DoCS2L%2BczXU7Ul5APxcB%2Bkf2dR8wYEEu97",
    icon: Icons.viber,
    placement: ["team"],
  },
  {
    id: "6",
    title: "Whatsapp",
    subtitle: "Chat with us",
    href: "https://wa.me/61451618045",
    icon: Icons.whatsapp,
    placement: ["footer", "team"],
  },
];

export { socialLinks };
