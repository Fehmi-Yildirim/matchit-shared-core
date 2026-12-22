export interface CreateCompanyRequest {
  name: string;
  description: string;
  website: string;
  location: string;
}

export interface UpdateCompanyRequest {
  name?: string;
  description?: string;
  website?: string;
  location?: string;
}

export interface CompanyResponse {
  id: string;
  name: string;
  slug: string;
  website: string | null;
  description: string | null;
  location: string | null;
  createdAt: string;
  updatedAt: string;
}
