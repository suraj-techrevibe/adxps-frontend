import { JSX } from "react";

import { IconProps, Icons } from "@workspace/ui/components/icons";

type PlacementType = "footer" | "team";

type SocialLink = {
  title: string;
  href: string;
  icon: (props: IconProps) => JSX.Element;
  placement: PlacementType[];
};

const socialLinks: SocialLink[] = [
  {
    title: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61566429634527",
    icon: Icons.facebook,
    placement: ["footer", "team"],
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/adxps.com.au/",
    icon: Icons.instagram,
    placement: ["footer", "team"],
  },
  {
    title: "Tiktok",
    href: "https://www.tiktok.com/@adxps_services",
    icon: Icons.tiktok,
    placement: ["footer", "team"],
  },
  {
    title: "Linkedin",
    href: "https://www.linkedin.com/company/ad-express-services",
    icon: Icons.linkedin,
    placement: ["team"],
  },
  {
    title: "Viber",
    href: "https://www.viber.com/",
    icon: Icons.viber,
    placement: ["team"],
  },
  {
    title: "Whatsapp",
    href: "https://wa.me/61451618045",
    icon: Icons.whatsapp,
    placement: ["footer", "team"],
  },
];

export { socialLinks };
