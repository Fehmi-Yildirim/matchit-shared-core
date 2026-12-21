import { describe, it, expect } from "@jest/globals";
import type {
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from "./password-reset.types";

describe("Password Reset types", () => {
  it("should accept a forgot password request", () => {
    const request: ForgotPasswordRequest = {
      email: "test@example.com",
    };

    const response: ForgotPasswordResponse = {
      message: "If the account exists, an email will be sent.",
    };

    expect(request.email).toBe("test@example.com");
    expect(response.message).toBeTruthy();
  });

  it("should accept a reset password request", () => {
    const request: ResetPasswordRequest = {
      token: "test-token",
      newPassword: "new-password-123",
    };

    const response: ResetPasswordResponse = {
      message: "Password has been reset successfully.",
    };

    expect(request.token).toBeTruthy();
    expect(request.newPassword).toBeTruthy();
    expect(response.message).toBeTruthy();
  });
});
