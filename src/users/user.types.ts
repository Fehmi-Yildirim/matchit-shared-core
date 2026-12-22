import type { UserRole, UserStatus } from "../auth/auth.types";

export interface UserBase {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
}

export interface User extends UserBase {
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile extends User {
  isDemo: boolean;
}

export interface UpdateUserRequest {
  firstName: string;
  lastName: string;
}

export interface AdminUpdateUserRequest {
  email?: string;
  role?: UserRole;
  status?: UserStatus;
}

export type UserResponse = User;
