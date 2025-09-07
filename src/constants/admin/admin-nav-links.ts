import {
  CalendarCogIcon,
  CoinsIcon,
  LayoutGridIcon,
  PlaneIcon,
  TicketsIcon,
  UsersIcon,
} from "lucide-react";

import { UserRoleEnum } from "@/types/user";

export const adminNavLinks = [
  {
    title: "Dasboard",
    url: "/admin/dashboard",
    icon: LayoutGridIcon,
    roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
  },
  {
    title: "Currency",
    url: "/admin/currencies",
    icon: CoinsIcon,
    roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
  },
  {
    title: "Flight Deal",
    url: "/admin/flight-deals",
    icon: PlaneIcon,
    roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
  },
  {
    title: "Event",
    url: "/admin/events",
    icon: CalendarCogIcon,
    roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
  },
  {
    title: "Event Booking",
    url: "/admin/event-bookings",
    icon: TicketsIcon,
    roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
  },
  {
    title: "Users",
    url: "/admin/users",
    icon: UsersIcon,
    roles: [UserRoleEnum.SUPER_ADMIN],
  },
];
