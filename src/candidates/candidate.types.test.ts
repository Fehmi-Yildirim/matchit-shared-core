import { describe, it, expect } from "@jest/globals";
import type {
  CandidateProfileRequest,
  CandidateProfileResponse,
} from "./candidate.types";

describe("CandidateProfileRequest", () => {
  it("supports optional candidate profile fields", () => {
    const request: CandidateProfileRequest = {
      headline: "Software Developer",
      location: "Amsterdam",
      salaryMin: 3500,
      salaryMax: 5000,
      currency: "EUR",
    };

    expect(request.headline).toBe("Software Developer");
    expect(request.salaryMin).toBe(3500);
  });
});

describe("CandidateProfileResponse", () => {
  it("supports a complete candidate profile response", () => {
    const response: CandidateProfileResponse = {
      id: "candidate-1",
      userId: "user-1",
      headline: "Software Developer",
      summary: "Experienced developer",
      location: "Amsterdam",
      salaryMin: "3500",
      salaryMax: "5000",
      currency: "EUR",
      availabilityDate: "2027-01-01T00:00:00.000Z",
      remotePreference: "HYBRID",
      cvOriginalName: "cv.pdf",
      cvMimeType: "application/pdf",
      cvSize: 1024,
      cvExpiresAt: "2027-12-31T00:00:00.000Z",
      cvRetentionConsent: true,
      cvConsentAt: "2026-12-22T00:00:00.000Z",
      photoUrl: null,
      cvUrl: "/api/v1/candidates/me/cv",
      createdAt: "2026-12-22T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };

    expect(response.id).toBe("candidate-1");
    expect(response.salaryMin).toBe("3500");
    expect(response.cvRetentionConsent).toBe(true);
  });
});
