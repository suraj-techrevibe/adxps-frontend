import { UserRoleEnum } from "@/types/user";
import { LayoutGridIcon, PlaneIcon, UsersIcon } from "lucide-react";

export const adminNavLinks = [
  {
    title: "Dasboard",
    url: "/admin/dashboard",
    icon: LayoutGridIcon,
    roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
  },
  {
    title: "Flight Deals",
    url: "/admin/flight-deals",
    icon: PlaneIcon,
    roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
  },
  {
    title: "Users",
    url: "/admin/users",
    icon: UsersIcon,
    roles: [UserRoleEnum.SUPER_ADMIN],
  },
];
