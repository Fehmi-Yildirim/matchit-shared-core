import { describe, it, expect } from "@jest/globals";
import type {
  CandidateMatchResponse,
  MatchExplanation,
  MatchResponse,
  MatchingQuery,
  MatchingResponse,
  RecruiterCandidateMatchResponse,
  RecruiterMatchJobsResponse,
} from "./matching.types";

describe("Matching types", () => {
  it("supports match scores and explanations", () => {
    const explanation: MatchExplanation = {
      algorithm: "weighted-skill-v1",
      strengths: [
        {
          skill: "TypeScript",
          candidateLevel: 4,
          requiredLevel: 3,
          required: true,
        },
      ],
      gaps: [
        {
          skill: "AWS",
          candidateLevel: null,
          requiredLevel: 2,
          required: false,
        },
      ],
      requirementsCount: 2,
    };

    const match: MatchResponse = {
      id: "match-1",
      candidateId: "candidate-1",
      jobId: "job-1",
      overallScore: "85.00",
      skillScore: "85.00",
      experienceScore: null,
      locationScore: null,
      salaryScore: null,
      availabilityScore: null,
      preferenceScore: null,
      explanation,
      calculatedAt: "2026-01-01T10:00:00.000Z",
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-01T10:00:00.000Z",
    };

    expect(match.overallScore).toBe("85.00");
    expect(match.explanation?.strengths).toHaveLength(1);
  });

  it("supports candidate match responses", () => {
    const response: CandidateMatchResponse = {
      id: "match-1",
      candidateId: "candidate-1",
      jobId: "job-1",
      overallScore: "85.00",
      skillScore: "85.00",
      experienceScore: null,
      locationScore: null,
      salaryScore: null,
      availabilityScore: null,
      preferenceScore: null,
      explanation: null,
      calculatedAt: "2026-01-01T10:00:00.000Z",
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-01T10:00:00.000Z",
      job: {
        id: "job-1",
        companyId: "company-1",
        createdByRecruiterId: "recruiter-1",
        title: "Frontend Developer",
        description: "A frontend role.",
        location: "Amsterdam",
        employmentType: "FULL_TIME",
        workMode: "HYBRID",
        salaryMin: "4000",
        salaryMax: "5500",
        currency: "EUR",
        status: "PUBLISHED",
        publishedAt: "2026-01-01T10:00:00.000Z",
        expiresAt: null,
        createdAt: "2026-01-01T10:00:00.000Z",
        updatedAt: "2026-01-01T10:00:00.000Z",
        company: {
          id: "company-1",
          name: "Example Technologies",
          slug: "example-technologies",
          website: null,
          description: null,
          location: "Amsterdam",
        },
        requirements: [
          {
            id: "requirement-1",
            jobId: "job-1",
            skillId: "skill-1",
            minimumLevel: 3,
            required: true,
            weight: "2.00",
            createdAt: "2026-01-01T10:00:00.000Z",
            updatedAt: "2026-01-01T10:00:00.000Z",
            skill: {
              name: "TypeScript",
            },
          },
        ],
      },
    };

    expect(response.job.requirements[0].skill.name).toBe("TypeScript");
  });

  it("supports recruiter candidate match responses", () => {
    const response: RecruiterCandidateMatchResponse = {
      id: "match-2",
      candidateId: "candidate-2",
      jobId: "job-1",
      overallScore: 90,
      skillScore: 90,
      experienceScore: null,
      locationScore: null,
      salaryScore: null,
      availabilityScore: null,
      preferenceScore: null,
      explanation: null,
      calculatedAt: "2026-01-01T10:00:00.000Z",
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-01T10:00:00.000Z",
      candidate: {
        id: "candidate-2",
        headline: "Backend Developer",
        summary: null,
        location: "Amsterdam",
        salaryMin: "4500",
        salaryMax: "6000",
        currency: "EUR",
        availabilityDate: null,
        remotePreference: "HYBRID",
        user: {
          firstName: "Alex",
          lastName: "Example",
        },
        candidateSkills: [
          {
            id: "candidate-skill-1",
            candidateId: "candidate-2",
            skillId: "skill-1",
            proficiencyLevel: 4,
            yearsOfExperience: "5.00",
            source: "SELF_REPORTED",
            confidence: null,
            verified: false,
            createdAt: "2026-01-01T10:00:00.000Z",
            updatedAt: "2026-01-01T10:00:00.000Z",
            skill: {
              name: "TypeScript",
            },
          },
        ],
      },
    };

    expect(response.candidate.user.firstName).toBe("Alex");
    expect(response.candidate.candidateSkills).toHaveLength(1);
  });

  it("supports recruiter match job summaries", () => {
    const response: RecruiterMatchJobsResponse = {
      data: [
        {
          id: "job-1",
          title: "Frontend Developer",
          matchCount: 12,
          strongMatchCount: 4,
          partialMatchCount: 6,
          noMatchCount: 2,
        },
      ],
    };

    expect(response.data[0].strongMatchCount).toBe(4);
  });

  it("supports matching pagination and filters", () => {
    const query: MatchingQuery = {
      page: 1,
      limit: 20,
      scoreRange: "strong",
    };

    const response: MatchingResponse<MatchResponse> = {
      data: [],
      meta: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };

    expect(query.scoreRange).toBe("strong");
    expect(response.meta.total).toBe(0);
  });
});
