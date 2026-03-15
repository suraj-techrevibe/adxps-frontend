enum UserRoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
  AGENT_EVENTS = "AGENT_EVENTS",
  AGENT_TRAVEL = "AGENT_TRAVEL",
  AGENT_CONSULT = "AGENT_CONSULT",
  AGENT_TAXATION = "AGENT_TAXATION",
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

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRoleEnum;
  avatar: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  loyaltyPoints: UserLoyaltyPoints;
  createdAt: Date;
  updatedAt: Date;
  // Hierarchy fields
  assignedAgentId?: string;
  assignedAgent?: Agent;
  managedBy?: string;
  managedByUser?: User;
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

export { 
  UserRoleEnum, 
  AgentStatusEnum,
  type User, 
  type Agent,
  type UserUpdatePayload,
  type ModuleStats,
  type HierarchyStats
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