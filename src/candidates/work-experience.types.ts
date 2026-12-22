export type EmploymentType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACT"
  | "FREELANCE"
  | "INTERNSHIP";

export interface WorkExperienceRequest {
  jobTitle: string;
  companyName: string;
  employmentType?: EmploymentType;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
}

export interface WorkExperienceUpdateRequest {
  jobTitle?: string;
  companyName?: string;
  employmentType?: EmploymentType;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
}

export interface WorkExperienceResponse {
  id: string;
  candidateId: string;
  jobTitle: string;
  companyName: string;
  employmentType: EmploymentType | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}
