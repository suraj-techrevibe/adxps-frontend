import { CoinsIcon, ReceiptIcon, UserCircleIcon, BellIcon, UsersIcon, HelpCircleIcon } from "lucide-react";

const sideNavLinks = [
  {
    title: "Account Details",
    url: "/profile",
    icon: UserCircleIcon,
  },
  {
    title: "AD Coins",
    url: "/ad-coins",
    icon: CoinsIcon,
  },
  {
    title: "Notification Setting",
    url: "/notifications",
    icon: BellIcon,
  },
  {
    title: "Refer Friends",
    url: "/refer-friends",
    icon: UsersIcon,
  },
  {
    title: "My Vouchers",
    url: "/vouchers",
    icon: ReceiptIcon,
  },
  {
    title: "Help Center",
    url: `${process.env.NEXT_PUBLIC_DOMAIN_CORE}/contact`,
    icon: HelpCircleIcon,
  },
];

export { sideNavLinks };
