import { describe, it, expect } from "@jest/globals";
import type {
  CertificationRequest,
  CertificationUpdateRequest,
  CertificationResponse,
} from "./certification.types";

describe("CertificationRequest", () => {
  it("supports a complete certification request", () => {
    const request: CertificationRequest = {
      name: "AWS Certified Developer",
      issuingOrganization: "Amazon Web Services",
      issueDate: "2025-01-15",
      expirationDate: "2028-01-15",
      credentialId: "AWS-12345",
      credentialUrl: "https://example.com/certificates/AWS-12345",
    };

    expect(request.name).toBe("AWS Certified Developer");
    expect(request.issuingOrganization).toBe("Amazon Web Services");
  });

  it("supports optional certification fields", () => {
    const request: CertificationRequest = {
      name: "First Aid",
      issuingOrganization: "Example Organization",
    };

    expect(request.issueDate).toBeUndefined();
  });
});

describe("CertificationUpdateRequest", () => {
  it("supports partial updates", () => {
    const request: CertificationUpdateRequest = {
      name: "AWS Certified Solutions Architect",
      expirationDate: "2029-01-15",
    };

    expect(request.name).toBe("AWS Certified Solutions Architect");
    expect(request.expirationDate).toBe("2029-01-15");
  });
});

describe("CertificationResponse", () => {
  it("supports a complete certification response", () => {
    const response: CertificationResponse = {
      id: "certification-1",
      candidateId: "candidate-1",
      name: "AWS Certified Developer",
      issuingOrganization: "Amazon Web Services",
      issueDate: "2025-01-15T00:00:00.000Z",
      expirationDate: "2028-01-15T00:00:00.000Z",
      credentialId: "AWS-12345",
      credentialUrl: "https://example.com/certificates/AWS-12345",
      createdAt: "2025-01-15T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };

    expect(response.id).toBe("certification-1");
    expect(response.credentialId).toBe("AWS-12345");
  });

  it("supports nullable response fields", () => {
    const response: CertificationResponse = {
      id: "certification-2",
      candidateId: "candidate-1",
      name: "First Aid",
      issuingOrganization: "Example Organization",
      issueDate: null,
      expirationDate: null,
      credentialId: null,
      credentialUrl: null,
      createdAt: "2024-01-01T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };

    expect(response.issueDate).toBeNull();
    expect(response.credentialUrl).toBeNull();
  });
});
