export enum EventRoleKey {
  OWNER = "EVENT_OWNER",
  MANAGER = "EVENT_MANAGER",
  CONTENT_EDITOR = "CONTENT_EDITOR",
  BOOKING_MANAGER = "BOOKING_MANAGER",
  GUEST_MANAGER = "GUEST_MANAGER",
  CHECKIN_STAFF = "CHECKIN_STAFF",
  VIEWER = "VIEWER",
}

export enum EventPermission {
  VIEW = "EVENT_VIEW",
  EDIT = "EVENT_EDIT",
  MANAGE_SCHEDULE = "EVENT_MANAGE_SCHEDULE",
  MANAGE_TICKETS = "EVENT_MANAGE_TICKETS",
  VIEW_BOOKINGS = "EVENT_VIEW_BOOKINGS",
  MANAGE_BOOKINGS = "EVENT_MANAGE_BOOKINGS",
  MANAGE_GUESTS = "EVENT_MANAGE_GUESTS",
  MANAGE_GALLERY = "EVENT_MANAGE_GALLERY",
  VIEW_ANALYTICS = "EVENT_VIEW_ANALYTICS",
  INVITE_USERS = "EVENT_INVITE_USERS",
  MANAGE_MEMBERS = "EVENT_MANAGE_MEMBERS",
  SUBMIT_REVIEW = "EVENT_SUBMIT_REVIEW",
  ARCHIVE = "EVENT_ARCHIVE",
  CHECK_IN_GUESTS = "EVENT_CHECK_IN_GUESTS",
}

export const EVENT_ROLE_LABELS: Record<EventRoleKey, string> = {
  [EventRoleKey.OWNER]: "Event Owner",
  [EventRoleKey.MANAGER]: "Event Manager",
  [EventRoleKey.CONTENT_EDITOR]: "Content Editor",
  [EventRoleKey.BOOKING_MANAGER]: "Booking Manager",
  [EventRoleKey.GUEST_MANAGER]: "Guest Manager",
  [EventRoleKey.CHECKIN_STAFF]: "Check-in Staff",
  [EventRoleKey.VIEWER]: "Viewer",
};

export type EventManagementUser = {
  userId: string;
  role: EventRoleKey;
  assignedAt: string;
  user?: { id: string; name: string; email: string; avatar?: string };
};

export type EventAccess = {
  role: EventRoleKey;
  permissions: EventPermission[];
};

export type EventTeamMember = {
  userId: string;
  name: string;
  email: string;
  avatar: string;
  events: Array<{
    eventId: string;
    eventTitle: string;
    role: EventRoleKey;
    assignedAt?: string;
  }>;
};
