import { describe, it, expect } from "@jest/globals";
import type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "./auth.types";

describe("Auth types", () => {
  it("should accept a valid AuthUser", () => {
    const user: AuthUser = {
      id: "user-1",
      email: "test@matchit.com",
      firstName: "Test",
      lastName: "User",
      role: "CANDIDATE",
    };

    expect(user.email).toBe("test@matchit.com");
  });

  it("should accept valid authentication requests and responses", () => {
    const login: LoginRequest = {
      email: "test@matchit.com",
      password: "password123",
    };

    const register: RegisterRequest = {
      ...login,
      firstName: "Test",
      lastName: "User",
      role: "CANDIDATE",
    };

    const response: AuthResponse = {
      user: {
        id: "user-1",
        email: register.email,
        firstName: register.firstName,
        lastName: register.lastName,
        role: register.role,
      },
      accessToken: "test-token",
    };

    expect(login.email).toBe(register.email);
    expect(response.user.id).toBe("user-1");
  });
});
