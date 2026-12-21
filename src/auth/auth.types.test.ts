import { describe, it, expect } from "@jest/globals";
import type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  RegisterResponse,
} from "./auth.types";

describe("Auth types", () => {
  const user: AuthUser = {
    id: "user-1",
    email: "test@example.com",
    firstName: "Test",
    lastName: "User",
    role: "CANDIDATE",
    status: "ACTIVE",
    isDemo: false,
  };

  it("should accept a valid AuthUser", () => {
    expect(user.status).toBe("ACTIVE");
  });

  it("should accept valid authentication requests and responses", () => {
    const login: LoginRequest = {
      email: "test@example.com",
      password: "password123",
    };

    const register: RegisterRequest = {
      ...login,
      firstName: "Test",
      lastName: "User",
      role: "CANDIDATE",
    };

    const response: AuthResponse = {
      user,
      accessToken: "test-token",
    };

    expect(login.email).toBe(register.email);
    expect(response.user.id).toBe("user-1");
  });

  it("should accept a valid registration response", () => {
    const response: RegisterResponse = {
      user: {
        id: "user-1",
        email: "test@example.com",
        firstName: "Test",
        lastName: "User",
        role: "CANDIDATE",
        status: "PENDING",
      },
      message: "Registration successful.",
    };

    expect(response.user.status).toBe("PENDING");
  });
});
