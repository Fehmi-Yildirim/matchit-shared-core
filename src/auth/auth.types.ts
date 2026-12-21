export type UserRole = "CANDIDATE" | "RECRUITER" | "ADMIN";

export type UserStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "PENDING"
  | "SUSPENDED"
  | "DELETED";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
  isDemo?: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: Exclude<UserRole, "ADMIN">;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}

export interface RegisterResponse {
  user: Omit<AuthUser, "isDemo">;
  message: string;
}
