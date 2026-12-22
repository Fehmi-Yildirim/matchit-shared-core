import { describe, it, expect } from "@jest/globals";
import type {
  LanguageProficiency,
  CandidateLanguageRequest,
  CandidateLanguageUpdateRequest,
  CandidateLanguageResponse,
} from "./language.types";

describe("CandidateLanguageRequest", () => {
  it("supports a complete language request", () => {
    const request: CandidateLanguageRequest = {
      language: "English",
      proficiency: "FLUENT",
    };

    expect(request.language).toBe("English");
    expect(request.proficiency).toBe("FLUENT");
  });
});

describe("CandidateLanguageUpdateRequest", () => {
  it("supports partial updates", () => {
    const request: CandidateLanguageUpdateRequest = {
      proficiency: "NATIVE",
    };

    expect(request.proficiency).toBe("NATIVE");
    expect(request.language).toBeUndefined();
  });
});

describe("CandidateLanguageResponse", () => {
  it("supports a complete language response", () => {
    const proficiency: LanguageProficiency = "PROFESSIONAL";

    const response: CandidateLanguageResponse = {
      id: "language-1",
      candidateId: "candidate-1",
      language: "Dutch",
      proficiency,
      createdAt: "2025-01-01T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };

    expect(response.id).toBe("language-1");
    expect(response.language).toBe("Dutch");
    expect(response.proficiency).toBe("PROFESSIONAL");
  });
});
