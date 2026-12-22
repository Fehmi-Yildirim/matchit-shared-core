import { describe, it, expect } from "@jest/globals";
import type {
  EmploymentType,
  WorkExperienceRequest,
  WorkExperienceUpdateRequest,
  WorkExperienceResponse,
} from "./work-experience.types";

describe("WorkExperienceRequest", () => {
  it("supports a complete work experience request", () => {
    const request: WorkExperienceRequest = {
      jobTitle: "Software Developer",
      companyName: "Example Company",
      employmentType: "FULL_TIME",
      startDate: "2022-01-01",
      isCurrent: true,
      description: "Developing applications",
    };

    expect(request.jobTitle).toBe("Software Developer");
    expect(request.employmentType).toBe("FULL_TIME");
  });
});

describe("WorkExperienceUpdateRequest", () => {
  it("supports partial updates", () => {
    const request: WorkExperienceUpdateRequest = {
      jobTitle: "Senior Developer",
      isCurrent: false,
      endDate: "2026-01-01",
    };

    expect(request.jobTitle).toBe("Senior Developer");
    expect(request.isCurrent).toBe(false);
  });
});

describe("WorkExperienceResponse", () => {
  it("supports a complete work experience response", () => {
    const employmentType: EmploymentType = "FULL_TIME";

    const response: WorkExperienceResponse = {
      id: "experience-1",
      candidateId: "candidate-1",
      jobTitle: "Software Developer",
      companyName: "Example Company",
      employmentType,
      startDate: "2022-01-01T00:00:00.000Z",
      endDate: null,
      isCurrent: true,
      description: "Developing applications",
      createdAt: "2022-01-01T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };

    expect(response.id).toBe("experience-1");
    expect(response.isCurrent).toBe(true);
    expect(response.endDate).toBeNull();
  });
});
