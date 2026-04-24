import { CoinsIcon, ReceiptIcon, UserCircleIcon, MapPinIcon, BellIcon, UsersIcon, HelpCircleIcon } from "lucide-react";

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
    title: "My Address",
    url: "/my-address",
    icon: MapPinIcon,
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
    title: "Managed Users",
    url: "/managed-users",
    icon: UsersIcon,
  },
  {
    title: "Help Center",
    url: "/help-center",
    icon: HelpCircleIcon,
  },
];

export { sideNavLinks };
