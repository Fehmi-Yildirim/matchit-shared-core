import { describe, it, expect } from "@jest/globals";
import type {
  GetSkillsRequest,
  CreateSkillRequest,
  UpdateSkillRequest,
  SkillResponse,
} from "./skill.types";

describe("Global Skill types", () => {
  it("supports skill search and category filtering", () => {
    const request: GetSkillsRequest = {
      search: "React",
      category: "FRONTEND",
    };

    expect(request.search).toBe("React");
    expect(request.category).toBe("FRONTEND");
  });

  it("supports creating a skill", () => {
    const request: CreateSkillRequest = {
      name: "React",
      category: "FRONTEND",
      description: "Frontend library",
    };

    expect(request.name).toBe("React");
    expect(request.category).toBe("FRONTEND");
  });

  it("supports partial skill updates", () => {
    const request: UpdateSkillRequest = {
      description: "Updated description",
    };

    expect(request.description).toBe("Updated description");
  });

  it("supports a complete skill response", () => {
    const response: SkillResponse = {
      id: "skill-1",
      name: "React",
      slug: "react",
      category: "FRONTEND",
      description: null,
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-02T10:00:00.000Z",
    };

    expect(response.slug).toBe("react");
    expect(response.description).toBeNull();
  });
});
