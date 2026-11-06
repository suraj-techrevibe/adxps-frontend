export enum UserRoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
  EVENT_ADMIN = "EVENT_ADMIN",
  TRAVEL_ADMIN = "TRAVEL_ADMIN",
  CONSULT_ADMIN = "CONSULT_ADMIN",
  TAXATION_ADMIN = "TAXATION_ADMIN",
  AGENT = "AGENT",
  ORGANISER = "ORGANISER",
}

export enum AgentStatusEnum {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  PENDING = "PENDING",
  TERMINATED = "TERMINATED",
}

export enum ModuleEnum {
  EVENTS = "EVENTS",
  TRAVEL = "TRAVEL",
  CONSULT = "CONSULT",
  TAXATION = "TAXATION",
}

export enum AgentActivityCategoryEnum {
  ACCOUNT = "ACCOUNT",
  CUSTOMER = "CUSTOMER",
  LEAD = "LEAD",
  TRANSACTION = "TRANSACTION",
  PLATFORM = "PLATFORM",
  WORKFLOW = "WORKFLOW",
}

export enum AgentActivityActionEnum {
  LOGIN = "LOGIN",
  LOGOUT = "LOGOUT",
  CUSTOMER_CREATED = "CUSTOMER_CREATED",
  CUSTOMER_UPDATED = "CUSTOMER_UPDATED",
  CUSTOMER_VERIFIED = "CUSTOMER_VERIFIED",
  LEAD_CREATED = "LEAD_CREATED",
  LEAD_ASSIGNED = "LEAD_ASSIGNED",
  LEAD_STATUS_CHANGED = "LEAD_STATUS_CHANGED",
  BOOKING_CREATED = "BOOKING_CREATED",
  BOOKING_UPDATED = "BOOKING_UPDATED",
  BOOKING_PAYMENT_COMPLETED = "BOOKING_PAYMENT_COMPLETED",
  BOOKING_CANCELLED = "BOOKING_CANCELLED",
  RECORD_CREATED = "RECORD_CREATED",
  RECORD_UPDATED = "RECORD_UPDATED",
  RECORD_DELETED = "RECORD_DELETED",
  FOLLOW_UP_LOGGED = "FOLLOW_UP_LOGGED",
  TASK_CREATED = "TASK_CREATED",
  TASK_COMPLETED = "TASK_COMPLETED",
}

export type Agent = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRoleEnum;
  avatar?: string;
  agentStatus?: AgentStatusEnum;
  managedBy?: string | null;
  agentId?: string | null;
  isEmailVerified?: boolean;
  createdAt?: Date | string;
  updatedAt?: Date | string;
};

export type AgentActivity = {
  id: string;
  agent: Pick<Agent, "id" | "name" | "email" | "role"> | string;
  actor: Pick<Agent, "id" | "name" | "email" | "role"> | string;
  actorRole: string;
  category: AgentActivityCategoryEnum;
  action: AgentActivityActionEnum;
  entityType?: string;
  entityId?: string;
  description: string;
  metadata?: Record<string, unknown>;
  source: string;
  createdAt: string;
};

export type AgentSession = {
  id: string;
  agent: Pick<Agent, "id" | "name" | "email" | "role"> | string;
  sessionId: string;
  loginAt: string;
  lastSeenAt: string;
  logoutAt?: string | null;
  durationSec?: number | null;
  ip?: string;
  userAgent?: string;
  device?: string;
  browser?: string;
  os?: string;
  endedReason?: "LOGOUT" | "EXPIRED" | "REVOKED" | "REPLACED" | null;
};

export type AgentActivitySummary = {
  total: number;
  today: number;
  week: number;
  month: number;
  byCategory: Array<{ category: AgentActivityCategoryEnum; count: number }>;
  lastActivityAt: string | null;
};

export type AgentSessionStats = {
  totalSessions: number;
  activeSessions: number;
  lastLoginAt: string | null;
  lastSeenAt: string | null;
};

export type AgentOverview = {
  agent: Agent;
  activitySummary: AgentActivitySummary;
  sessionStats: AgentSessionStats;
  recentActivities: AgentActivity[];
};

export type AgentDirectorySummary = {
  total: number;
  active: number;
  pending: number;
  inactive: number;
  terminated: number;
  activitiesToday: number;
  activitiesThisWeek: number;
  activeSessions: number;
  lastActivityAt: string | null;
};

// --- Broker (agent ↔ own clients) ---------------------------------------

/** Business grouping for records derived from a client's source documents. */
export enum ClientActivityKindEnum {
  BOOKING = "BOOKING",
  INQUIRY = "INQUIRY",
  FILING = "FILING",
  DONATION = "DONATION",
}

export type ClientActivityKind = `${ClientActivityKindEnum}`;

/** One record from any module, normalised for the merged feed. */
export type ClientActivityItem = {
  id: string;
  source: string;
  kind: ClientActivityKind;
  module: string;
  label: string;
  title: string;
  status: string | null;
  amount: number | null;
  currency: string | null;
  userId: string | null;
  createdAt: string | null;
};

export type ClientActivityCounts = {
  total: number;
  today: number;
  lastActivityAt: string | null;
  byKind: Record<ClientActivityKind, number>;
  bySource: Record<string, number>;
};

/** A user the agent invited — the only person they can ever see. */
export type MyClient = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  isEmailVerified?: boolean;
  invitationStatus?: string | null;
  createdAt?: string;
  /** Derived across all 12 source collections. */
  lastActivityAt: string | null;
  recordCount: number;
};

export type MyClientDetail = {
  client: MyClient;
  counts: ClientActivityCounts;
  activity: {
    results: ClientActivityItem[];
    limit: number;
    page: number;
    totalPages: number;
    totalResults: number;
  };
};

/** Payload of `GET /agents/me/summary`. */
export type ClientActivitySummary = {
  clients: { total: number; active: number; pendingInvitation: number };
  clientActivity: ClientActivityCounts;
  ownActivity: AgentActivitySummary;
  sessions: AgentSessionStats;
};

type UserLoyaltyPoints = {
  available: number;
  expired: number;
  total: number;
};

type UserAddress = {
  id: string;
  label: 'home' | 'work' | 'other';
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
};

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRoleEnum;
  agentStatus?: AgentStatusEnum;
  managedBy?: string | null;
  agentId?: string | null;
  isAgent?: boolean;
  createdBy?: string | null;
  avatar: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  addresses: UserAddress[];
  loyaltyPoints: UserLoyaltyPoints;
  createdAt: Date;
  updatedAt: Date;
  invitationStatus?: 'PENDING' | 'ACCEPTED' | 'REVOKED' | 'EXPIRED' | 'FAILED' | null;
  invitationSentAt?: Date | string;
  invitationExpiresAt?: Date | string;
  authorizedModules?: string[];
  authorizedPermissions?: string[];
  // Additional profile fields
  language?: string;
  occupation?: string;
  servicesInterested?: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relation: string;
  };
  communicationPreference?: string[];
  additionalInfo?: string;
};

type UserUpdatePayload = {
  id: string;
  body: {
    name?: string;
    email?: string;
    phone?: string;
    role?: string;
    isEmailVerified?: boolean;
    isPhoneVerified?: boolean;
    isAgent?: boolean;
  };
};

const hasAdminPortalAccess = (
  user: Pick<User, "role" | "authorizedPermissions">
) => Boolean(user.authorizedPermissions?.length);

/**
 * Agent behaviour (broker dashboard, client scoping, own-activity views) keys
 * off the shared `AGENT` test rather than a fixed list, so custom agent roles
 * and legacy `*_AGENT` slugs behave the same as the generic `AGENT` role.
 */
const isAgentRole = (role?: string | null) =>
  Boolean(role && /(?:^|_)AGENT$/.test(role));

export { 
  type User, 
  type UserUpdatePayload, 
  hasAdminPortalAccess,
  isAgentRole
};

export type AgentClientActivity = {
  id: string;
  type: string;
  title: string;
  referenceNumber?: string | null;
  status?: string | null;
  createdAt: string;
};

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Avatar Management Request Types
export interface UploadAvatarRequest {
  avatar: File;
}

export interface DeleteAvatarRequest {
  userId: string;
}

// Address Management Request Types
export interface AddAddressRequest {
  label: 'home' | 'work' | 'other';
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  isDefault?: boolean;
}

export interface UpdateAddressRequest {
  addressId: string;
  label?: 'home' | 'work' | 'other';
  name?: string;
  phone?: string;
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  zip?: string;
  isDefault?: boolean;
}

export interface DeleteAddressRequest {
  addressId: string;
}

export interface SetDefaultAddressRequest {
  addressId: string;
}
