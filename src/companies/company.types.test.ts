import { describe, it, expect } from "@jest/globals";
import type {
  CreateCompanyRequest,
  UpdateCompanyRequest,
  CompanyResponse,
} from "./company.types";

describe("Company types", () => {
  it("supports company creation", () => {
    const request: CreateCompanyRequest = {
      name: "Example Technologies",
      description: "Technology company",
      website: "https://example.com",
      location: "Amsterdam",
    };

    expect(request.name).toBe("Example Technologies");
  });

  it("supports partial company updates", () => {
    const request: UpdateCompanyRequest = {
      name: "Updated Technologies",
    };

    expect(request.name).toBe("Updated Technologies");
  });

  it("supports a complete company response", () => {
    const response: CompanyResponse = {
      id: "company-1",
      name: "Example Technologies",
      slug: "example-technologies",
      website: "https://example.com",
      description: "Technology company",
      location: "Amsterdam",
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-02T10:00:00.000Z",
    };

    expect(response.slug).toBe("example-technologies");
  });

  it("supports nullable company response fields", () => {
    const response: CompanyResponse = {
      id: "company-2",
      name: "Example Company",
      slug: "example-company",
      website: null,
      description: null,
      location: null,
      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-02T10:00:00.000Z",
    };

    expect(response.website).toBeNull();
    expect(response.location).toBeNull();
  });
});
