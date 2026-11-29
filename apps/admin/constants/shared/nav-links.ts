import {
  BookHeadphonesIcon,
  BookMarkedIcon,
  BookUserIcon,
  BriefcaseBusinessIcon,
  CalendarCogIcon,
  BadgePercentIcon,
  ClipboardListIcon,
  CoinsIcon,
  FileBoxIcon,
  FileEditIcon,
  HandCoinsIcon,
  HistoryIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  LucideIcon,
  MessageSquareQuoteIcon,
  NewspaperIcon,
  PlaneIcon,
  ReceiptIcon,
  TicketsIcon,
  TicketsPlaneIcon,
  UsersIcon,
  Users2Icon,
  BarChart3Icon,
  UserPlusIcon,
  HandshakeIcon,
  FileTextIcon,
  WorkflowIcon,
  ActivityIcon,
  UserCogIcon,
} from "lucide-react";

import { UserRoleEnum } from "@workspace/types/user";

// Force all enum values to be included in bundle to prevent tree-shaking
const ALL_USER_ROLES = [
  UserRoleEnum.USER,
  UserRoleEnum.ADMIN,
  UserRoleEnum.SUPER_ADMIN,
  UserRoleEnum.EVENT_ADMIN,
  UserRoleEnum.TRAVEL_ADMIN,
  UserRoleEnum.CONSULT_ADMIN,
  UserRoleEnum.TAXATION_ADMIN,
  UserRoleEnum.AGENT,
];

type NavSublink = {
  title: string;
  url: string;
  icon: LucideIcon;
  roles: UserRoleEnum[];
  target?: string;
};

type NavLink = {
  title: string;
  module?: string;
  sublinks: NavSublink[];
};

const navLinks: NavLink[] = [
  {
    title: "Analytics",
    sublinks: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutGridIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.AGENT,
        ],
      },
      {
        title: "Recent activity",
        url: "/activity",
        icon: ActivityIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
    ],
  },
  {
    title: "Agent Management",
    sublinks: [
      {
        title: "Agents",
        url: "/agents",
        icon: UserCogIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.EVENT_ADMIN,
          UserRoleEnum.TRAVEL_ADMIN,
          UserRoleEnum.CONSULT_ADMIN,
          UserRoleEnum.TAXATION_ADMIN,
        ],
      },
      {
        title: "Activity Monitoring",
        url: "/agent-activities",
        icon: ActivityIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.EVENT_ADMIN,
          UserRoleEnum.TRAVEL_ADMIN,
          UserRoleEnum.CONSULT_ADMIN,
          UserRoleEnum.TAXATION_ADMIN,
        ],
      },
    ],
  },
  {
    // Broker section: agents see the clients they invited and everything
    // those clients do. Gated on VIEW_OWN_CLIENTS, so admins never see it.
    title: "My Business",
    sublinks: [
      {
        title: "My Clients",
        url: "/my-clients",
        icon: UsersIcon,
        roles: [
          UserRoleEnum.AGENT,
        ],
      },
    ],
  },
  {
    title: "Taxation",
    module: "TAXATION",
    sublinks: [
      {
        title: "File Tax",
        url: "/tax-filings",
        icon: FileEditIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.TAXATION_ADMIN,
        ],
      },
      {
        title: "Expert Booking",
        url: "/tax-expert-bookings",
        icon: BookUserIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.TAXATION_ADMIN,
        ],
      },
      {
        title: "Loan Inquiries",
        url: "/loan-inquiries",
        icon: HandCoinsIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.TAXATION_ADMIN,
        ],
      },
    ],
  },
  {
    title: "Travel",
    module: "TRAVEL",
    sublinks: [
      {
        title: "Hot Deal",
        url: "/travel-flight-deals",
        icon: PlaneIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.TRAVEL_ADMIN,
        ],
      },
      {
        title: "Flight Booking",
        url: "/travel-flight-bookings",
        icon: TicketsPlaneIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.TRAVEL_ADMIN,
        ],
      },
      {
        title: "Package Booking",
        url: "/travel-package-bookings",
        icon: FileBoxIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.TRAVEL_ADMIN,
        ],
      },
    ],
  },
  {
    title: "Consult",
    module: "CONSULT",
    sublinks: [
      {
        title: "Appointment Booking",
        url: "/consult-appointment-bookings",
        icon: BookHeadphonesIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.CONSULT_ADMIN,
        ],
      },
      {
        title: "Instructor Booking",
        url: "/consult-instructor-bookings",
        icon: BookMarkedIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.CONSULT_ADMIN,
        ],
      },
    ],
  },
  {
    title: "Event",
    module: "EVENTS",
    sublinks: [
      {
        title: "Overview",
        url: "/events/overview",
        icon: LayoutDashboardIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.EVENT_ADMIN,
        ],
      },
      {
        title: "Event Listing",
        url: "/events",
        icon: CalendarCogIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.EVENT_ADMIN,
        ],
      },
      {
        title: "Event Booking",
        url: "/event-bookings",
        icon: TicketsIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.EVENT_ADMIN,
        ],
      },
      {
        title: "Promotions",
        url: "/events/promotions",
        icon: BadgePercentIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.EVENT_ADMIN,
        ],
      },
      {
        title: "Organiser Requests",
        url: "/event-organizer-requests",
        icon: ClipboardListIcon,
        roles: [
          UserRoleEnum.ADMIN,
          UserRoleEnum.SUPER_ADMIN,
          UserRoleEnum.EVENT_ADMIN,
        ],
      },
    ],
  },
  {
    title: "Remittance",
    sublinks: [
      {
        title: "Currency",
        url: "/currencies",
        icon: CoinsIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
    ],
  },
  {
    title: "Careers",
    sublinks: [
      {
        title: "Openings",
        url: "/careers",
        icon: BriefcaseBusinessIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
    ],
  },
  {
    title: "AD Coins",
    sublinks: [
      {
        title: "History",
        url: "/loyalty/transactions",
        icon: HistoryIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Voucher",
        url: "/vouchers",
        icon: ReceiptIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
    ],
  },
  {
    title: "Kirtan Saanjh",
    sublinks: [
      {
        title: "Content",
        url: "/kirtan-saanjh/content",
        icon: FileTextIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Volunteers",
        url: "/kirtan-saanjh/volunteers",
        icon: UserPlusIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Partners",
        url: "/kirtan-saanjh/partners",
        icon: HandshakeIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Contributions",
        url: "/kirtan-saanjh/donations",
        icon: HandCoinsIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Updates",
        url: "/kirtan-saanjh/updates",
        icon: NewspaperIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
    ],
  },
  {
    title: "Others",
    sublinks: [
      {
        title: "Testimonial",
        url: "/testimonials",
        icon: MessageSquareQuoteIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Users",
        url: "/users",
        icon: UsersIcon,
        roles: [UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Roles",
        url: "/roles",
        icon: Users2Icon,
        roles: [UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Contact Submissions",
        url: "/contact-submissions",
        icon: MessageSquareQuoteIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
      {
        title: "Queue Dashboard",
        url: process.env.NEXT_PUBLIC_QUEUE_ADMIN_URL ?? "http://localhost:8080/v1/queues/admin",
        icon: WorkflowIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
        target: "_blank",
      },
    ],
  },
  {
    title: "Site Content",
    sublinks: [
      {
        title: "Terms & Policies",
        url: "/site-content",
        icon: FileTextIcon,
        roles: [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN],
      },
    ],
  },
];

export { navLinks };
