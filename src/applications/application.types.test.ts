import { describe, it, expect } from "@jest/globals";
import type {
  ApplicationStatus,
  CreateApplicationRequest,
  UpdateApplicationStatusRequest,
  CandidateApplicationResponse,
  RecruiterApplicationResponse,
} from "./application.types";

describe("Application types", () => {
  it("supports application creation", () => {
    const request: CreateApplicationRequest = {
      coverLetter: "I am interested in this position.",
    };

    expect(request.coverLetter).toBeDefined();
  });

  it("supports all application statuses", () => {
    const statuses: ApplicationStatus[] = [
      "PENDING",
      "REVIEWING",
      "ACCEPTED",
      "REJECTED",
      "WITHDRAWN",
    ];

    expect(statuses).toHaveLength(5);
  });

  it("supports application status updates", () => {
    const request: UpdateApplicationStatusRequest = {
      status: "REVIEWING",
    };

    expect(request.status).toBe("REVIEWING");
  });

  it("supports candidate application responses", () => {
    const response: CandidateApplicationResponse = {
      id: "application-1",
      jobId: "job-1",
      candidateId: "candidate-1",
      coverLetter: null,
      status: "PENDING",
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-01T10:00:00.000Z",
      cvUrl: null,
      job: {
        id: "job-1",
        title: "Frontend Developer",
        location: "Amsterdam",
        workMode: "HYBRID",
        employmentType: "FULL_TIME",
        company: {
          id: "company-1",
          name: "Example Technologies",
          slug: "example-technologies",
        },
      },
    };

    expect(response.status).toBe("PENDING");
  });

  it("supports recruiter application responses", () => {
    const response: RecruiterApplicationResponse = {
      id: "application-2",
      jobId: "job-1",
      candidateId: "candidate-1",
      coverLetter: "My motivation.",
      status: "REVIEWING",
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-02T10:00:00.000Z",
      cvUrl: "/api/v1/applications/application-2/cv",
      job: {
        id: "job-1",
        title: "Backend Developer",
        location: null,
        workMode: "REMOTE",
        employmentType: "FULL_TIME",
        company: {
          id: "company-1",
          name: "Example Technologies",
          slug: "example-technologies",
        },
      },
      candidate: {
        id: "candidate-1",
        firstName: "Alex",
        lastName: "Example",
        email: "alex@example.com",
        headline: "Backend Developer",
        summary: null,
        location: "Amsterdam",
      },
    };

    expect(response.candidate.email).toBe("alex@example.com");
  });
});
