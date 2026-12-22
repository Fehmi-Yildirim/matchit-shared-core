import { describe, it, expect } from "@jest/globals";
import type {
  CvBuilderDataResponse,
  CvPreviewResponse,
  GenerateCvRequest,
  CvTemplateId,
  CvSectionId,
} from "./cv-builder.types";

describe("CV Builder types", () => {
  it("supports available templates", () => {
    const templates: CvTemplateId[] = ["modern", "professional", "minimal"];

    expect(templates).toHaveLength(3);
  });

  it("supports available CV sections", () => {
    const sections: CvSectionId[] = [
      "summary",
      "experience",
      "education",
      "skills",
      "certifications",
      "languages",
    ];

    expect(sections).toHaveLength(6);
  });

  it("supports CV builder data", () => {
    const response: CvBuilderDataResponse = {
      profile: {
        personalInfo: {
          firstName: "Alex",
          lastName: "Morgan",
          email: "alex@example.com",
          location: null,
        },
        headline: "Software Engineer",
        summary: null,
        workExperiences: [],
        educations: [],
        certifications: [],
        languages: [],
        skills: [],
      },
      templates: ["modern", "professional", "minimal"],
    };

    expect(response.profile.personalInfo.firstName).toBe("Alex");
    expect(response.templates).toHaveLength(3);
  });

  it("supports CV generation options", () => {
    const request: GenerateCvRequest = {
      template: "professional",
      sections: ["summary", "experience", "skills"],
      content: {
        headline: "Senior Software Engineer",
        summary: "Experienced software engineer.",
        experience: [
          {
            jobTitle: "Software Engineer",
            companyName: "Example Company",
          },
        ],
        skills: [{ name: "TypeScript" }],
      },
    };

    expect(request.template).toBe("professional");
    expect(request.content?.skills).toHaveLength(1);
  });

  it("supports partial content overrides", () => {
    const request: GenerateCvRequest = {
      content: {
        summaryTitle: "About me",
        education: [
          {
            institutionName: "Example University",
          },
        ],
        languages: [
          {
            language: "English",
            proficiency: "FLUENT",
          },
        ],
      },
    };

    expect(request.content?.summaryTitle).toBe("About me");
    expect(request.content?.education?.[0]?.institutionName).toBe(
      "Example University",
    );
  });

  it("supports CV preview responses", () => {
    const response: CvPreviewResponse = {
      template: {
        id: "modern",
        name: "Modern",
        accentColor: "#2563eb",
        fontSize: 10,
        headerAlignment: "left",
        headerFontSize: 26,
        sectionHeadingStyle: "uppercase",
        showSectionDivider: true,
      },
      sections: ["summary", "experience"],
      personalInfo: {
        firstName: "Alex",
        lastName: "Morgan",
        email: "alex@example.com",
        location: "Amsterdam",
      },
      headline: "Software Engineer",
      summaryTitle: "Professional summary",
      summary: null,
      workExperiences: [],
      educations: [],
      skills: [{ name: "TypeScript" }],
      certifications: [],
      languages: [],
    };

    expect(response.template.id).toBe("modern");
    expect(response.skills[0]?.name).toBe("TypeScript");
  });

  it("supports nullable CV profile fields", () => {
    const response: CvBuilderDataResponse = {
      profile: {
        personalInfo: {
          firstName: "Alex",
          lastName: "Morgan",
          email: "alex@example.com",
          location: null,
        },
        headline: null,
        summary: null,
        workExperiences: [
          {
            jobTitle: "Developer",
            companyName: "Example Company",
            employmentType: null,
            startDate: "2024-01-01T00:00:00.000Z",
            endDate: null,
            isCurrent: true,
            description: null,
          },
        ],
        educations: [
          {
            institutionName: "Example University",
            degree: null,
            fieldOfStudy: null,
            startDate: null,
            endDate: null,
            description: null,
          },
        ],
        certifications: [],
        languages: [],
        skills: [],
      },
      templates: ["modern"],
    };

    expect(response.profile.headline).toBeNull();
    expect(response.profile.workExperiences[0]?.endDate).toBeNull();
    expect(response.profile.educations[0]?.startDate).toBeNull();
  });
});
