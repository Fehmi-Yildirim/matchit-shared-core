export type ContentLocale = "nl" | "en";

export type ContentStatus = "DRAFT" | "PUBLISHED" | "PRIVATE" | "ARCHIVED";

export interface ContentTranslationResponse {
  id: string;
  pageId: string;
  locale: ContentLocale;
  slug: string;
  title: string | null;
  content: Record<string, unknown> | null;
  status: ContentStatus;
  publishedAt: string | null;
  updatedById: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ContentPageResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  translations: ContentTranslationResponse[];
}

export interface CreateContentRequest {
  title: string;
  locale: ContentLocale;
  content: Record<string, unknown>;
}

export interface UpdateContentTranslationRequest {
  title?: string;
  content?: Record<string, unknown>;
  status?: ContentStatus;
}

export interface UpdateContentStatusRequest {
  status: ContentStatus;
}

export interface PublicContentPageResponse {
  slug: string;
  locale: ContentLocale;
  title: string | null;
  content: Record<string, unknown> | null;
  publishedAt: string | null;
  translations: Array<{
    locale: ContentLocale;
    slug: string;
  }>;
}
