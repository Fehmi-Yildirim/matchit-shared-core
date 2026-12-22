export type ApplicationStatus =
  | "PENDING"
  | "REVIEWING"
  | "ACCEPTED"
  | "REJECTED"
  | "WITHDRAWN";

export interface ApplicationCompany {
  id: string;
  name: string;
  slug?: string;
}

export interface ApplicationJob {
  id: string;
  title: string;
  description?: string | null;
  location: string | null;
  workMode: string;
  employmentType: string;
  company: ApplicationCompany;
}

export interface ApplicationCandidate {
  id: string;
  firstName: string;
  lastName: string;
}

export interface RecruiterApplicationCandidate extends ApplicationCandidate {
  email: string;
  headline?: string | null;
  summary?: string | null;
  location?: string | null;
}

export interface CandidateApplicationResponse {
  id: string;
  jobId: string;
  candidateId: string;
  coverLetter: string | null;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
  cvUrl?: string | null;
  job: ApplicationJob;
}

export interface CandidateApplicationDetailResponse extends CandidateApplicationResponse {
  candidate: ApplicationCandidate;
}

export interface RecruiterApplicationResponse extends CandidateApplicationResponse {
  candidate: RecruiterApplicationCandidate;
}

export interface RecruiterApplicationDetailResponse extends RecruiterApplicationResponse {
  job: ApplicationJob & {
    description?: string | null;
  };
}

export interface CreateApplicationRequest {
  coverLetter?: string;
}

export interface UpdateApplicationStatusRequest {
  status: ApplicationStatus;
}
