import { describe, it, expect } from "@jest/globals";
import type { User, UserProfile } from "../index";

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
});
