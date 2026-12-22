import type {
  EmploymentType,
  LanguageProficiency,
  SkillCategory,
} from "../candidates";

export type CvTemplateId = "modern" | "professional" | "minimal";

export type CvSectionId =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "certifications"
  | "languages";

export interface CvTemplate {
  id: CvTemplateId;
  name: string;
  accentColor: string;
  fontSize: number;
  headerAlignment: "left" | "center";
  headerFontSize: number;
  sectionHeadingStyle: "uppercase" | "title-case";
  showSectionDivider: boolean;
}

export interface CvPersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  location: string | null;
}

export interface CvWorkExperience {
  jobTitle: string;
  companyName: string;
  employmentType: EmploymentType | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string | null;
}

export interface CvEducation {
  institutionName: string;
  degree: string | null;
  fieldOfStudy: string | null;
  startDate: string | null;
  endDate: string | null;
  description: string | null;
}

export interface CvProfileSkill {
  proficiencyLevel: number;
  yearsOfExperience: string | null;
  skill: {
    name: string;
    category: SkillCategory;
  };
}

export interface CvCertification {
  name: string;
  issuingOrganization: string;
  issueDate: string | null;
  expirationDate: string | null;
  credentialId: string | null;
  credentialUrl: string | null;
}

export interface CvLanguage {
  language: string;
  proficiency: LanguageProficiency;
}

export interface CvProfile {
  personalInfo: CvPersonalInfo;
  headline: string | null;
  summary: string | null;
  workExperiences: CvWorkExperience[];
  educations: CvEducation[];
  certifications: CvCertification[];
  languages: CvLanguage[];
  skills: CvProfileSkill[];
}

export interface CvBuilderDataResponse {
  profile: CvProfile;
  templates: CvTemplateId[];
}

export interface CvExperienceOverride {
  jobTitle?: string;
  companyName?: string;
  employmentType?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
}

export interface CvEducationOverride {
  institutionName?: string;
  degree?: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface CvSkillOverride {
  name: string;
}

export interface CvCertificationOverride {
  name?: string;
  issuingOrganization?: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface CvLanguageOverride {
  language?: string;
  proficiency?: string;
}

export interface CvContentOverrides {
  headline?: string;
  summaryTitle?: string;
  summary?: string;
  experience?: CvExperienceOverride[];
  education?: CvEducationOverride[];
  skills?: CvSkillOverride[];
  certifications?: CvCertificationOverride[];
  languages?: CvLanguageOverride[];
}

export interface GenerateCvRequest {
  template?: CvTemplateId;
  sections?: CvSectionId[];
  content?: CvContentOverrides;
}

export interface CvPreviewResponse {
  template: CvTemplate;
  sections: CvSectionId[];
  personalInfo: CvPersonalInfo;
  headline: string | null;
  summaryTitle: string;
  summary: string | null;
  workExperiences: CvWorkExperience[];
  educations: CvEducation[];
  skills: CvSkillOverride[];
  certifications: CvCertification[];
  languages: CvLanguage[];
}
