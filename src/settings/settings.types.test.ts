import { describe, it, expect } from "@jest/globals";
import type {
  CvRetentionSettingResponse,
  UpdateCvRetentionSettingRequest,
} from "./settings.types";

describe("CV retention settings types", () => {
  it("supports a retention setting response", () => {
    const response: CvRetentionSettingResponse = {
      days: 28,
    };

    expect(response.days).toBe(28);
  });

  it("supports an updated retention period", () => {
    const request: UpdateCvRetentionSettingRequest = {
      days: 90,
    };

    expect(request.days).toBe(90);
  });

  it("supports the minimum retention period", () => {
    const request: UpdateCvRetentionSettingRequest = {
      days: 1,
    };

    expect(request.days).toBe(1);
  });

  it("supports the maximum retention period", () => {
    const request: UpdateCvRetentionSettingRequest = {
      days: 3650,
    };

    expect(request.days).toBe(3650);
  });
});
