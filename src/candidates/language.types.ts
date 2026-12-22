export type LanguageProficiency =
  | "BASIC"
  | "CONVERSATIONAL"
  | "PROFESSIONAL"
  | "FLUENT"
  | "NATIVE";

export interface CandidateLanguageRequest {
  language: string;
  proficiency: LanguageProficiency;
}

export interface CandidateLanguageUpdateRequest {
  language?: string;
  proficiency?: LanguageProficiency;
}

export interface CandidateLanguageResponse {
  id: string;
  candidateId: string;
  language: string;
  proficiency: LanguageProficiency;
  createdAt: string;
  updatedAt: string;
}
