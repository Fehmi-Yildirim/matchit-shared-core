import type { UserStatus } from "../auth/auth.types";
import type { ApplicationStatus } from "../applications/application.types";
import type { SkillCategory } from "../candidates/candidate-skill.types";
import type { JobEmploymentType, JobStatus, WorkMode } from "../jobs/job.types";

export interface DashboardCompany {
  id: string;
  name: string;
  slug: string;
}

export interface CandidateDashboardApplication {
  id: string;
  status: ApplicationStatus;
  createdAt: string;
  job: {
    id: string;
    title: string;
    company: {
      id: string;
      name: string;
    };
  };
}

export interface CandidateDashboardJob {
  id: string;
  title: string;
  location: string | null;
  employmentType: JobEmploymentType;
  workMode: WorkMode;
  publishedAt: string | null;
  company: {
    id: string;
    name: string;
  };
}

export interface CandidateDashboardSkill {
  proficiencyLevel: number;
  yearsOfExperience: string | null;
  skill: {
    id: string;
    name: string;
    category: SkillCategory;
  };
}

export interface CandidateDashboardResponse {
  profile: {
    status: UserStatus;
    completionPercentage: number;
    headline: string | null;
    summary: string | null;
    location: string | null;
    salaryMin: string | null;
    salaryMax: string | null;
    currency: string | null;
    availabilityDate: string | null;
    remotePreference: string | null;
  };
  applications: {
    total: number;
    byStatus: Record<ApplicationStatus, number>;
    recent: CandidateDashboardApplication[];
  };
  jobs: {
    recommendedCount: number;
    availableCount: number;
    recent: CandidateDashboardJob[];
  };
  skills: {
    total: number;
    items: CandidateDashboardSkill[];
  };
}

export interface RecruiterDashboardJob {
  id: string;
  title: string;
  status: JobStatus;
  publishedAt: string | null;
  createdAt: string;
}

export interface RecruiterDashboardApplication {
  id: string;
  status: ApplicationStatus;
  createdAt: string;
  job: {
    id: string;
    title: string;
  };
  candidate: {
    id: string;
    headline: string | null;
    location: string | null;
  };
}

export interface RecruiterDashboardResponse {
  profile: {
    status: UserStatus;
    jobTitle: string | null;
    company: DashboardCompany | null;
  };
  jobs: {
    total: number;
    published: number;
    draft: number;
    closed: number;
    recent: RecruiterDashboardJob[];
  };
  applications: {
    total: number;
    byStatus: Record<ApplicationStatus, number>;
    recent: RecruiterDashboardApplication[];
  };
}
