export type SkillCategory =
  | "FRONTEND"
  | "BACKEND"
  | "FULLSTACK"
  | "MOBILE"
  | "DEVOPS"
  | "CLOUD"
  | "DATA"
  | "AI_ML"
  | "SECURITY"
  | "DATABASE"
  | "TESTING"
  | "PROJECT_MANAGEMENT"
  | "DESIGN"
  | "OTHER";

export type CandidateSkillSource =
  | "SELF_REPORTED"
  | "CV"
  | "AI_EXTRACTED"
  | "ASSESSMENT"
  | "VERIFIED"
  | "RECRUITER_CONFIRMED";

export interface CandidateSkillRequest {
  skillId: string;
  proficiencyLevel: number;
  yearsOfExperience: number;
}

export interface CandidateSkillUpdateRequest {
  proficiencyLevel?: number;
  yearsOfExperience?: number;
}

export interface CandidateSkillDetails {
  id: string;
  name: string;
  slug: string;
  category: SkillCategory;
  description: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CandidateSkillResponse {
  id: string;
  candidateId: string;
  skillId: string;
  proficiencyLevel: number;
  yearsOfExperience: string | null;
  source: CandidateSkillSource;
  confidence: string | null;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
  skill: CandidateSkillDetails;
}
