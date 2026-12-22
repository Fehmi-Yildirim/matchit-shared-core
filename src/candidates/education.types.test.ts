import { describe, it, expect } from "@jest/globals";
import type {
  EducationRequest,
  EducationUpdateRequest,
  EducationResponse,
} from "./education.types";

describe("EducationRequest", () => {
  it("supports a complete education request", () => {
    const request: EducationRequest = {
      institutionName: "Example University",
      degree: "Bachelor",
      fieldOfStudy: "Computer Science",
      startDate: "2020-09-01",
      endDate: "2023-06-30",
      description: "Bachelor degree",
    };

    expect(request.institutionName).toBe("Example University");
    expect(request.degree).toBe("Bachelor");
  });
});

describe("EducationUpdateRequest", () => {
  it("supports partial updates", () => {
    const request: EducationUpdateRequest = {
      degree: "Master",
      endDate: "2026-06-30",
    };

    expect(request.degree).toBe("Master");
    expect(request.endDate).toBe("2026-06-30");
  });
});

describe("EducationResponse", () => {
  it("supports a complete education response", () => {
    const response: EducationResponse = {
      id: "education-1",
      candidateId: "candidate-1",
      institutionName: "Example University",
      degree: "Bachelor",
      fieldOfStudy: "Computer Science",
      startDate: "2020-09-01T00:00:00.000Z",
      endDate: "2023-06-30T00:00:00.000Z",
      description: "Bachelor degree",
      createdAt: "2020-09-01T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };

    expect(response.id).toBe("education-1");
    expect(response.candidateId).toBe("candidate-1");
    expect(response.endDate).not.toBeNull();
  });

  it("supports nullable education fields", () => {
    const response: EducationResponse = {
      id: "education-2",
      candidateId: "candidate-1",
      institutionName: "Example College",
      degree: null,
      fieldOfStudy: null,
      startDate: null,
      endDate: null,
      description: null,
      createdAt: "2024-01-01T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };

    expect(response.degree).toBeNull();
    expect(response.startDate).toBeNull();
  });
});
