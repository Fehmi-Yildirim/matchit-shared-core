export interface CvRetentionSettingResponse {
  days: number;
}

export interface UpdateCvRetentionSettingRequest {
  days: number;
}

export type CvRetentionResponse = CvRetentionSettingResponse;
