import { describe, it, expect } from "@jest/globals";
import type {
  RecruiterProfileResponse,
  UpdateRecruiterProfileRequest,
} from "./recruiter.types";

describe("Recruiter profile types", () => {
  it("supports a complete recruiter profile response", () => {
    const profile: RecruiterProfileResponse = {
      id: "recruiter-1",
      userId: "user-1",
      companyId: "company-1",
      jobTitle: "Recruitment Manager",
      createdAt: "2026-12-22T09:00:00.000Z",
      updatedAt: "2026-12-22T09:30:00.000Z",
    };

    expect(profile.jobTitle).toBe("Recruitment Manager");
    expect(profile.companyId).toBe("company-1");
  });

  it("supports nullable recruiter profile fields", () => {
    const profile: RecruiterProfileResponse = {
      id: "recruiter-2",
      userId: "user-2",
      companyId: null,
      jobTitle: null,
      createdAt: "2026-12-22T09:00:00.000Z",
      updatedAt: "2026-12-22T09:30:00.000Z",
    };

    expect(profile.companyId).toBeNull();
    expect(profile.jobTitle).toBeNull();
  });

  it("supports a recruiter profile update", () => {
    const request: UpdateRecruiterProfileRequest = {
      jobTitle: "Senior Recruiter",
    };

    expect(request.jobTitle).toBe("Senior Recruiter");
  });

  it("supports a partial recruiter profile update", () => {
    const request: UpdateRecruiterProfileRequest = {};

    expect(request.jobTitle).toBeUndefined();
  });

  it("supports clearing the recruiter job title", () => {
    const request: UpdateRecruiterProfileRequest = {
      jobTitle: "",
    };

    expect(request.jobTitle).toBe("");
  });
});
