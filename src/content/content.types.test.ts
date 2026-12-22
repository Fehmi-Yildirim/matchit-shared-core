import { describe, it, expect } from "@jest/globals";
import type {
  ContentLocale,
  ContentStatus,
  ContentTranslationResponse,
  ContentPageResponse,
  CreateContentRequest,
  UpdateContentTranslationRequest,
  UpdateContentStatusRequest,
  PublicContentPageResponse,
} from "./content.types";

describe("Content types", () => {
  it("supports content locales", () => {
    const locales: ContentLocale[] = ["nl", "en"];

    expect(locales).toHaveLength(2);
  });

  it("supports content statuses", () => {
    const statuses: ContentStatus[] = [
      "DRAFT",
      "PUBLISHED",
      "PRIVATE",
      "ARCHIVED",
    ];

    expect(statuses).toHaveLength(4);
  });

  it("supports a content translation response", () => {
    const translation: ContentTranslationResponse = {
      id: "translation-1",
      pageId: "page-1",
      locale: "en",
      slug: "about-us",
      title: "About us",
      content: { type: "doc", content: [] },
      status: "PUBLISHED",
      publishedAt: "2026-01-01T00:00:00.000Z",
      updatedById: "user-1",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };

    expect(translation.status).toBe("PUBLISHED");
    expect(translation.locale).toBe("en");
  });

  it("supports nullable translation fields", () => {
    const translation: ContentTranslationResponse = {
      id: "translation-2",
      pageId: "page-1",
      locale: "nl",
      slug: "over-ons",
      title: null,
      content: null,
      status: "DRAFT",
      publishedAt: null,
      updatedById: null,
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };

    expect(translation.title).toBeNull();
    expect(translation.publishedAt).toBeNull();
  });

  it("supports a content page response", () => {
    const page: ContentPageResponse = {
      id: "page-1",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
      translations: [],
    };

    expect(page.translations).toHaveLength(0);
  });

  it("supports creating content", () => {
    const request: CreateContentRequest = {
      title: "About us",
      locale: "en",
      content: { type: "doc", content: [] },
    };

    expect(request.locale).toBe("en");
  });

  it("supports partial translation updates", () => {
    const request: UpdateContentTranslationRequest = {
      title: "Updated title",
      status: "DRAFT",
    };

    expect(request.title).toBe("Updated title");
    expect(request.status).toBe("DRAFT");
  });

  it("supports updating content status", () => {
    const request: UpdateContentStatusRequest = {
      status: "PUBLISHED",
    };

    expect(request.status).toBe("PUBLISHED");
  });

  it("supports a public content page response", () => {
    const response: PublicContentPageResponse = {
      slug: "about-us",
      locale: "en",
      title: "About us",
      content: { type: "doc", content: [] },
      publishedAt: "2026-01-01T00:00:00.000Z",
      translations: [
        { locale: "en", slug: "about-us" },
        { locale: "nl", slug: "over-ons" },
      ],
    };

    expect(response.translations).toHaveLength(2);
  });
});
