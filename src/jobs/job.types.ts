import type { SkillResponse } from "../skills/skill.types";

export type JobEmploymentType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACT"
  | "FREELANCE"
  | "INTERNSHIP";

export type WorkMode = "REMOTE" | "HYBRID" | "ONSITE" | "FLEXIBLE";

export type JobStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "PAUSED"
  | "CLOSED"
  | "ARCHIVED";

export type JobSort = "newest" | "salary" | "title";

export interface JobCompany {
  id: string;
  name: string;
  slug: string;
  website: string | null;
  description: string | null;
  location: string | null;
}

export interface JobRequirementResponse {
  id: string;
  jobId: string;
  skillId: string;
  minimumLevel: number;
  required: boolean;
  weight: string | number | null;
  createdAt: string;
  updatedAt: string;
  skill: SkillResponse;
}

export interface JobResponse {
  id: string;
  companyId: string;
  createdByRecruiterId: string;
  title: string;
  description: string;
  location: string | null;
  employmentType: JobEmploymentType;
  workMode: WorkMode;
  salaryMin: string | number | null;
  salaryMax: string | number | null;
  currency: string | null;
  status: JobStatus;
  publishedAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
  requirements: JobRequirementResponse[];
}

export interface CandidateJobResponse extends JobResponse {
  company: JobCompany;
  matchScore?: string | number | null;
}

export interface GetJobsRequest {
  q?: string;
  location?: string;
  workMode?: WorkMode;
  workModes?: WorkMode[];
  employmentType?: JobEmploymentType;
  employmentTypes?: JobEmploymentType[];
  salaryMin?: number;
  salaryMax?: number;
  skillIds?: string[];
  sort?: JobSort;
  page?: number;
  limit?: number;
  onlyMatches?: boolean;
}

export interface JobDiscoveryResponse {
  items: CandidateJobResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateJobRequest {
  title: string;
  description: string;
  location?: string;
  employmentType: JobEmploymentType;
  workMode: WorkMode;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  expiresAt?: string;
  requiredSkillIds?: string[];
  preferredSkillIds?: string[];
}

export interface UpdateJobRequest {
  title?: string;
  description?: string;
  location?: string;
  employmentType?: JobEmploymentType;
  workMode?: WorkMode;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  expiresAt?: string;
  requiredSkillIds?: string[];
  preferredSkillIds?: string[];
}

export interface UpdateJobRequirementsRequest {
  requiredSkillIds?: string[];
  preferredSkillIds?: string[];
}

export interface CreateJobRequirementRequest {
  skillId: string;
  required: boolean;
  minimumLevel: number;
}

export interface UpdateJobRequirementRequest {
  required?: boolean;
  minimumLevel?: number;
}

export interface RemoveJobRequirementResponse {
  message: string;
}
