import { describe, it, expect } from "@jest/globals";
import type {
  SkillCategory,
  CandidateSkillSource,
  CandidateSkillRequest,
  CandidateSkillUpdateRequest,
  CandidateSkillResponse,
} from "./candidate-skill.types";

describe("CandidateSkillRequest", () => {
  it("supports a complete skill request", () => {
    const request: CandidateSkillRequest = {
      skillId: "skill-1",
      proficiencyLevel: 4,
      yearsOfExperience: 3,
    };

    expect(request.skillId).toBe("skill-1");
    expect(request.proficiencyLevel).toBe(4);
    expect(request.yearsOfExperience).toBe(3);
  });
});

describe("CandidateSkillUpdateRequest", () => {
  it("supports partial updates", () => {
    const request: CandidateSkillUpdateRequest = {
      proficiencyLevel: 5,
    };

    expect(request.proficiencyLevel).toBe(5);
    expect(request.yearsOfExperience).toBeUndefined();
  });
});

describe("CandidateSkillResponse", () => {
  it("supports a complete candidate skill response", () => {
    const category: SkillCategory = "BACKEND";
    const source: CandidateSkillSource = "SELF_REPORTED";

    const response: CandidateSkillResponse = {
      id: "candidate-skill-1",
      candidateId: "candidate-1",
      skillId: "skill-1",
      proficiencyLevel: 4,
      yearsOfExperience: "3.5",
      source,
      confidence: null,
      verified: false,
      createdAt: "2025-01-01T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
      skill: {
        id: "skill-1",
        name: "TypeScript",
        slug: "typescript",
        category,
        description: "Typed JavaScript programming language",
      },
    };

    expect(response.skill.name).toBe("TypeScript");
    expect(response.skill.category).toBe("BACKEND");
    expect(response.proficiencyLevel).toBe(4);
    expect(response.yearsOfExperience).toBe("3.5");
    expect(response.source).toBe("SELF_REPORTED");
  });
});
