export interface RecruiterProfileResponse {
  id: string;
  userId: string;
  companyId: string | null;
  jobTitle: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateRecruiterProfileRequest {
  jobTitle?: string;
}

export type RecruiterProfile = RecruiterProfileResponse;
