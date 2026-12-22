export interface CandidateProfileRequest {
  headline?: string;
  summary?: string;
  location?: string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  availabilityDate?: string;
  remotePreference?: string;
}

export interface CandidateProfileResponse {
  id: string;
  userId: string;
  headline: string | null;
  summary: string | null;
  location: string | null;
  salaryMin: string | null;
  salaryMax: string | null;
  currency: string | null;
  availabilityDate: string | null;
  remotePreference: string | null;
  cvOriginalName: string | null;
  cvMimeType: string | null;
  cvSize: number | null;
  cvExpiresAt: string | null;
  cvRetentionConsent: boolean;
  cvConsentAt: string | null;
  photoUrl: string | null;
  cvUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
