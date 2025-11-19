import { JSX } from "react";

import { IconProps, Icons } from "@workspace/ui/components/icons";

type SocialLink = {
  title: string;
  href: string;
  icon: (props: IconProps) => JSX.Element;
};

const socialLinks: SocialLink[] = [
  {
    title: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61566429634527",
    icon: Icons.facebook,
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/adxps_services",
    icon: Icons.instagram,
  },
  {
    title: "Tiktok",
    href: "https://www.tiktok.com/@adxps_services",
    icon: Icons.tiktok,
  },
  {
    title: "Whatsapp",
    href: "https://wa.me/61451618045",
    icon: Icons.whatsapp,
  },
];

export { socialLinks };
