import type { CandidateSkillSource } from "../candidates/candidate-skill.types";
import type { JobCompany, JobResponse } from "../jobs/job.types";

export interface MatchSkillDetail {
  skill: string;
  candidateLevel: number | null;
  requiredLevel: number;
  required: boolean;
}

export interface MatchExplanation {
  algorithm: string;
  strengths: MatchSkillDetail[];
  gaps: MatchSkillDetail[];
  requirementsCount: number;
}

export interface MatchResponse {
  id: string;
  candidateId: string;
  jobId: string;
  overallScore: string | number;
  skillScore: string | number | null;
  experienceScore: string | number | null;
  locationScore: string | number | null;
  salaryScore: string | number | null;
  availabilityScore: string | number | null;
  preferenceScore: string | number | null;
  explanation: MatchExplanation | null;
  calculatedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface MatchingJobRequirement {
  id: string;
  jobId: string;
  skillId: string;
  minimumLevel: number;
  required: boolean;
  weight: string | number | null;
  createdAt: string;
  updatedAt: string;
  skill: {
    name: string;
  };
}

export interface MatchingCandidateJob extends Omit<
  JobResponse,
  "requirements"
> {
  company: JobCompany;
  requirements: MatchingJobRequirement[];
}

export interface CandidateMatchResponse extends MatchResponse {
  job: MatchingCandidateJob;
}

export interface MatchedCandidateSkill {
  id: string;
  candidateId: string;
  skillId: string;
  proficiencyLevel: number;
  yearsOfExperience: string | number | null;
  source: CandidateSkillSource;
  confidence: string | null;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
  skill: {
    name: string;
  };
}

export interface MatchedCandidate {
  id: string;
  headline: string | null;
  summary: string | null;
  location: string | null;
  salaryMin: string | number | null;
  salaryMax: string | number | null;
  currency: string | null;
  availabilityDate: string | null;
  remotePreference: string | null;
  user: {
    firstName: string;
    lastName: string;
  };
  candidateSkills: MatchedCandidateSkill[];
}

export interface RecruiterCandidateMatchResponse extends MatchResponse {
  candidate: MatchedCandidate;
}

export interface RecruiterMatchJobResponse {
  id: string;
  title: string;
  matchCount: number;
  strongMatchCount: number;
  partialMatchCount: number;
  noMatchCount: number;
}

export interface RecruiterMatchJobsResponse {
  data: RecruiterMatchJobResponse[];
}

export interface MatchingMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface MatchingResponse<TMatch> {
  data: TMatch[];
  meta: MatchingMeta;
}

export type MatchingScoreRange = "all" | "strong" | "partial" | "none";

export interface MatchingQuery {
  page?: number;
  limit?: number;
  scoreRange?: MatchingScoreRange;
}
