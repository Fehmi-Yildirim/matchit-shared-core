import type { SkillCategory } from "../candidates/candidate-skill.types";

export interface GetSkillsRequest {
  search?: string;
  category?: SkillCategory;
}

export interface CreateSkillRequest {
  name: string;
  category: SkillCategory;
  description?: string;
}

export interface UpdateSkillRequest {
  name?: string;
  category?: SkillCategory;
  description?: string;
}

export interface SkillResponse {
  id: string;
  name: string;
  slug: string;
  category: SkillCategory;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}
