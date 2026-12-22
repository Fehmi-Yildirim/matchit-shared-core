import { describe, it, expect } from "@jest/globals";
import type {
  CandidateDashboardResponse,
  RecruiterDashboardResponse,
} from "./dashboard.types";

describe("Dashboard types", () => {
  it("supports a complete candidate dashboard response", () => {
    const dashboard: CandidateDashboardResponse = {
      profile: {
        status: "ACTIVE",
        completionPercentage: 75,
        headline: "Backend Developer",
        summary: "Experienced developer",
        location: "Amsterdam",
        salaryMin: "4000",
        salaryMax: "5500",
        currency: "EUR",
        availabilityDate: null,
        remotePreference: "HYBRID",
      },
      applications: {
        total: 2,
        byStatus: {
          PENDING: 1,
          REVIEWING: 1,
          ACCEPTED: 0,
          REJECTED: 0,
          WITHDRAWN: 0,
        },
        recent: [
          {
            id: "application-1",
            status: "PENDING",
            createdAt: "2026-12-22T09:00:00.000Z",
            job: {
              id: "job-1",
              title: "Backend Developer",
              company: {
                id: "company-1",
                name: "Example Company",
              },
            },
          },
        ],
      },
      jobs: {
        recommendedCount: 3,
        availableCount: 10,
        recent: [
          {
            id: "job-2",
            title: "Software Engineer",
            location: "Amsterdam",
            employmentType: "FULL_TIME",
            workMode: "HYBRID",
            publishedAt: "2026-12-20T10:00:00.000Z",
            company: {
              id: "company-1",
              name: "Example Company",
            },
          },
        ],
      },
      skills: {
        total: 1,
        items: [
          {
            proficiencyLevel: 4,
            yearsOfExperience: "5",
            skill: {
              id: "skill-1",
              name: "TypeScript",
              category: "BACKEND",
            },
          },
        ],
      },
    };

    expect(dashboard.profile.completionPercentage).toBe(75);
    expect(dashboard.applications.total).toBe(2);
    expect(dashboard.jobs.availableCount).toBe(10);
    expect(dashboard.skills.total).toBe(1);
  });

  it("supports nullable candidate dashboard fields", () => {
    const dashboard: CandidateDashboardResponse = {
      profile: {
        status: "PENDING",
        completionPercentage: 0,
        headline: null,
        summary: null,
        location: null,
        salaryMin: null,
        salaryMax: null,
        currency: null,
        availabilityDate: null,
        remotePreference: null,
      },
      applications: {
        total: 0,
        byStatus: {
          PENDING: 0,
          REVIEWING: 0,
          ACCEPTED: 0,
          REJECTED: 0,
          WITHDRAWN: 0,
        },
        recent: [],
      },
      jobs: {
        recommendedCount: 0,
        availableCount: 0,
        recent: [],
      },
      skills: {
        total: 0,
        items: [],
      },
    };

    expect(dashboard.profile.headline).toBeNull();
    expect(dashboard.applications.recent).toHaveLength(0);
  });

  it("supports a recruiter dashboard response", () => {
    const dashboard: RecruiterDashboardResponse = {
      profile: {
        status: "ACTIVE",
        jobTitle: "Technical Recruiter",
        company: {
          id: "company-1",
          name: "Example Company",
          slug: "example-company",
        },
      },
      jobs: {
        total: 3,
        published: 2,
        draft: 1,
        closed: 0,
        recent: [
          {
            id: "job-1",
            title: "Backend Developer",
            status: "PUBLISHED",
            publishedAt: "2026-12-20T10:00:00.000Z",
            createdAt: "2026-12-19T10:00:00.000Z",
          },
        ],
      },
      applications: {
        total: 5,
        byStatus: {
          PENDING: 2,
          REVIEWING: 1,
          ACCEPTED: 1,
          REJECTED: 1,
          WITHDRAWN: 0,
        },
        recent: [
          {
            id: "application-1",
            status: "PENDING",
            createdAt: "2026-12-22T09:00:00.000Z",
            job: {
              id: "job-1",
              title: "Backend Developer",
            },
            candidate: {
              id: "candidate-1",
              headline: "Backend Developer",
              location: "Amsterdam",
            },
          },
        ],
      },
    };

    expect(dashboard.jobs.total).toBe(3);
    expect(dashboard.applications.total).toBe(5);
    expect(dashboard.profile.company?.slug).toBe("example-company");
  });

  it("supports a recruiter without a company", () => {
    const dashboard: RecruiterDashboardResponse = {
      profile: {
        status: "ACTIVE",
        jobTitle: null,
        company: null,
      },
      jobs: {
        total: 0,
        published: 0,
        draft: 0,
        closed: 0,
        recent: [],
      },
      applications: {
        total: 0,
        byStatus: {
          PENDING: 0,
          REVIEWING: 0,
          ACCEPTED: 0,
          REJECTED: 0,
          WITHDRAWN: 0,
        },
        recent: [],
      },
    };

    expect(dashboard.profile.company).toBeNull();
    expect(dashboard.jobs.total).toBe(0);
  });
});
