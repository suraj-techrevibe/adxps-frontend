import { Facebook, Instagram, Github, MessageCircle } from "lucide-react";

export const footerLinks = [
  {
    title: "Useful Links",
    target: "_self",
    items: [
      { title: "Home", href: "/" },
      { title: "Featured", href: "/featured" },
      { title: "Categories", href: "/categories" },
      { title: "FAQs", href: "/#faqs" },
    ],
  },
  {
    title: "Company",
    target: "_self",
    items: [
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

export const footerContact = {
  address: "Level 1, 154 Marsden street, Parramatta 2150 NSW",
  email: "consult@adxps.com.au",
  phone1: { label: "(02) 9059 8258", href: "+61290598258" },
  phone2: { label: "+61 451 618 045", href: "+61451618045" },
};

export const footerSocials = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61574715519195", icon: Facebook },
  { label: "Message", href: "https://m.me", icon: MessageCircle },
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "Instagram", href: "https://www.instagram.com/adxps_services", icon: Instagram },
];