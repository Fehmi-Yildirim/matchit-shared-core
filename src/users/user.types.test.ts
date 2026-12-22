import { describe, it, expect } from "@jest/globals";
import type {
  User,
  UserProfile,
  UpdateUserRequest,
  UserResponse,
  AdminUpdateUserRequest,
} from "../index";

describe("User types", () => {
  it("should support a standard user", () => {
    const user: User = {
      id: "user-1",
      email: "user@example.com",
      firstName: "Test",
      lastName: "User",
      role: "CANDIDATE",
      status: "ACTIVE",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };

    expect(user.email).toBe("user@example.com");
  });

  it("should support a user profile with isDemo", () => {
    const user: UserProfile = {
      id: "user-1",
      email: "user@example.com",
      firstName: "Test",
      lastName: "User",
      role: "CANDIDATE",
      status: "ACTIVE",
      isDemo: false,
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };

    expect(user.isDemo).toBe(false);
  });

  it("should support updating a user's name", () => {
    const update: UpdateUserRequest = {
      firstName: "Test",
      lastName: "User",
    };

    expect(update.firstName).toBe("Test");
    expect(update.lastName).toBe("User");
  });

  it("should support a user response", () => {
    const response: UserResponse = {
      id: "user-1",
      email: "user@example.com",
      firstName: "Test",
      lastName: "User",
      role: "CANDIDATE",
      status: "ACTIVE",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };

    expect(response.id).toBe("user-1");
  });

  it("should support an admin user update", () => {
    const update: AdminUpdateUserRequest = {
      email: "updated@example.com",
      role: "RECRUITER",
      status: "ACTIVE",
    };

    expect(update.email).toBe("updated@example.com");
    expect(update.role).toBe("RECRUITER");
    expect(update.status).toBe("ACTIVE");
  });
});
