export enum UserRoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
  EVENT_ADMIN = "EVENT_ADMIN",
  TRAVEL_ADMIN = "TRAVEL_ADMIN",
  CONSULT_ADMIN = "CONSULT_ADMIN",
  TAXATION_ADMIN = "TAXATION_ADMIN",
  EVENT_AGENT = "EVENT_AGENT",
  TRAVEL_AGENT = "TRAVEL_AGENT",
  CONSULT_AGENT = "CONSULT_AGENT",
  TAXATION_AGENT = "TAXATION_AGENT",
  ORGANISER = "ORGANISER",
}

enum AgentStatusEnum {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  PENDING = "PENDING",
  TERMINATED = "TERMINATED",
}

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
  avatar: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  addresses: UserAddress[];
  loyaltyPoints: UserLoyaltyPoints;
  createdAt: Date;
  updatedAt: Date;
  // Hierarchy fields
  assignedAgentId?: string;
  assignedAgent?: Agent;
  managedBy?: string;
  managedByUser?: User;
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

type Agent = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRoleEnum;
  status: AgentStatusEnum;
  moduleId: string;
  assignedModules?: string[];
  managedUsersCount: number;
  createdAt: Date;
  updatedAt: Date;
  // Hierarchy fields
  managedBy?: string;
  managedByUser?: User;
};

type ModuleStats = {
  agents: number;
  users: number;
};

type HierarchyStats = {
  totalAgents: number;
  activeAgents: number;
  inactiveAgents: number;
  moduleBreakdown: Record<string, ModuleStats>;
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
  };
};

const ADMIN_PORTAL_ROLES = [
  UserRoleEnum.ADMIN,
  UserRoleEnum.SUPER_ADMIN,
] as const;

const AGENT_PORTAL_ROLES = [
  UserRoleEnum.EVENT_AGENT,
  UserRoleEnum.TRAVEL_AGENT,
  UserRoleEnum.CONSULT_AGENT,
  UserRoleEnum.TAXATION_AGENT,
] as const;

const hasAdminPortalAccess = (
  user: Pick<User, "role" | "authorizedPermissions">
) =>
  ADMIN_PORTAL_ROLES.includes(user.role as (typeof ADMIN_PORTAL_ROLES)[number]) ||
  user.authorizedPermissions?.includes("GET_DASHBOARD_ANALYTICS") === true ||
  (AGENT_PORTAL_ROLES.includes(user.role as (typeof AGENT_PORTAL_ROLES)[number]) &&
    (user.authorizedPermissions?.some((permission) => permission.startsWith("VIEW_") && permission.endsWith("_USERS")) ?? false));

export { 
  AgentStatusEnum,
  type User, 
  type Agent,
  type UserUpdatePayload,
  type ModuleStats,
  type HierarchyStats,
  ADMIN_PORTAL_ROLES,
  AGENT_PORTAL_ROLES,
  hasAdminPortalAccess
};

// API Request Types
export interface CreateAgentRequest {
  name: string;
  email: string;
  phone?: string;
  moduleId: string;
  role: UserRoleEnum;
  status?: AgentStatusEnum;
  assignedModules?: string[];
}

export interface UpdateAgentStatusRequest {
  agentId: string;
  status: AgentStatusEnum;
}

export interface AssignUserToAgentRequest {
  userId: string;
  agentId: string;
}

export interface GetAgentsByAdminRequest {
  moduleId?: string;
  status?: AgentStatusEnum;
  page?: number;
  limit?: number;
}

export interface GetUsersByAgentRequest {
  agentId: string;
  page?: number;
  limit?: number;
}

export interface GetHierarchyStatsRequest {
  moduleId?: string;
  timeRange?: '7d' | '30d' | '90d' | '1y';
}

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface HierarchyStatsResponse {
  totalAgents: number;
  activeAgents: number;
  inactiveAgents: number;
  moduleBreakdown: Record<string, ModuleStats>;
  timeRange: string;
  lastUpdated: string;
}

export interface AgentStats {
  totalManagedUsers: number;
  activeUsers: number;
  pendingUsers: number;
  moduleDistribution: Record<string, number>;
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
