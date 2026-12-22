export type NotificationType =
  | "APPLICATION_RECEIVED"
  | "APPLICATION_STATUS_UPDATED"
  | "NEW_MATCH"
  | "JOB_STATUS_UPDATED"
  | "SYSTEM";

export interface NotificationResponse {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  actionUrl: string | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

export interface GetNotificationsRequest {
  page?: number;
  limit?: number;
  unreadOnly?: boolean;
}

export interface NotificationsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface NotificationsResponse {
  data: NotificationResponse[];
  meta: NotificationsMeta;
}
