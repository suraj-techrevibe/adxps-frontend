export enum UserRoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
  EVENT_ADMIN = "EVENT_ADMIN",
  TRAVEL_ADMIN = "TRAVEL_ADMIN",
  CONSULT_ADMIN = "CONSULT_ADMIN",
  TAXATION_ADMIN = "TAXATION_ADMIN",
  ORGANISER = "ORGANISER",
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

export { 
  type User, 
  type UserUpdatePayload,
  hasAdminPortalAccess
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
