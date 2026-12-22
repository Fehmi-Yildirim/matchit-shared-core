import { describe, it, expect } from "@jest/globals";
import type {
  CreateJobRequest,
  UpdateJobRequest,
  GetJobsRequest,
  JobResponse,
  JobRequirementResponse,
  CreateJobRequirementRequest,
  UpdateJobRequirementRequest,
  JobDiscoveryResponse,
} from "./job.types";

describe("Job types", () => {
  it("supports creating a job", () => {
    const request: CreateJobRequest = {
      title: "Frontend Developer",
      description: "Build web applications",
      employmentType: "FULL_TIME",
      workMode: "HYBRID",
    };

    expect(request.title).toBe("Frontend Developer");
  });

  it("supports partial job updates", () => {
    const request: UpdateJobRequest = {
      title: "Senior Frontend Developer",
    };

    expect(request.title).toBe("Senior Frontend Developer");
  });

  it("supports job discovery filters", () => {
    const request: GetJobsRequest = {
      q: "React",
      workModes: ["REMOTE", "HYBRID"],
      employmentTypes: ["FULL_TIME"],
      skillIds: ["skill-1"],
      sort: "newest",
      page: 1,
      limit: 20,
    };

    expect(request.workModes).toHaveLength(2);
    expect(request.sort).toBe("newest");
  });

  it("supports job requirement creation", () => {
    const request: CreateJobRequirementRequest = {
      skillId: "skill-1",
      required: true,
      minimumLevel: 3,
    };

    expect(request.minimumLevel).toBe(3);
  });

  it("supports partial requirement updates", () => {
    const request: UpdateJobRequirementRequest = {
      minimumLevel: 4,
    };

    expect(request.minimumLevel).toBe(4);
  });

  it("supports a complete job response", () => {
    const response: JobResponse = {
      id: "job-1",
      companyId: "company-1",
      createdByRecruiterId: "recruiter-1",
      title: "Frontend Developer",
      description: "Build web applications",
      location: null,
      employmentType: "FULL_TIME",
      workMode: "REMOTE",
      salaryMin: "4000",
      salaryMax: "6000",
      currency: "EUR",
      status: "PUBLISHED",
      publishedAt: "2026-01-01T10:00:00.000Z",
      expiresAt: null,
      createdAt: "2026-01-01T09:00:00.000Z",
      updatedAt: "2026-01-02T09:00:00.000Z",
      requirements: [],
    };

    expect(response.status).toBe("PUBLISHED");
    expect(response.requirements).toHaveLength(0);
  });

  it("supports a job requirement response", () => {
    const response: JobRequirementResponse = {
      id: "requirement-1",
      jobId: "job-1",
      skillId: "skill-1",
      minimumLevel: 3,
      required: true,
      weight: null,
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-01T10:00:00.000Z",
      skill: {
        id: "skill-1",
        name: "React",
        slug: "react",
        category: "FRONTEND",
        description: null,
        createdAt: "2026-01-01T10:00:00.000Z",
        updatedAt: "2026-01-01T10:00:00.000Z",
      },
    };

    expect(response.skill.name).toBe("React");
  });

  it("supports job discovery responses", () => {
    const response: JobDiscoveryResponse = {
      items: [],
      total: 0,
      page: 1,
      limit: 20,
      totalPages: 0,
    };

    expect(response.totalPages).toBe(0);
  });
});
