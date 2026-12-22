import { describe, it, expect } from "@jest/globals";
import type {
  NotificationType,
  NotificationResponse,
  GetNotificationsRequest,
  NotificationsResponse,
} from "./notification.types";

describe("Notification types", () => {
  it("supports notification types", () => {
    const types: NotificationType[] = [
      "APPLICATION_RECEIVED",
      "APPLICATION_STATUS_UPDATED",
      "NEW_MATCH",
      "JOB_STATUS_UPDATED",
      "SYSTEM",
    ];

    expect(types).toHaveLength(5);
  });

  it("supports a complete notification response", () => {
    const notification: NotificationResponse = {
      id: "notification-1",
      userId: "user-1",
      type: "NEW_MATCH",
      title: "Nieuwe match gevonden",
      message: "Er is een nieuwe vacaturematch gevonden.",
      actionUrl: "/matches",
      isRead: false,
      readAt: null,
      createdAt: "2026-12-22T09:00:00.000Z",
    };

    expect(notification.isRead).toBe(false);
    expect(notification.actionUrl).toBe("/matches");
  });

  it("supports nullable notification fields", () => {
    const notification: NotificationResponse = {
      id: "notification-2",
      userId: "user-2",
      type: "SYSTEM",
      title: "Systeemmelding",
      message: "Je profiel is bijgewerkt.",
      actionUrl: null,
      isRead: true,
      readAt: "2026-12-22T09:30:00.000Z",
      createdAt: "2026-12-22T09:00:00.000Z",
    };

    expect(notification.actionUrl).toBeNull();
    expect(notification.readAt).not.toBeNull();
  });

  it("supports notification query filters", () => {
    const query: GetNotificationsRequest = {
      page: 1,
      limit: 20,
      unreadOnly: true,
    };

    expect(query.unreadOnly).toBe(true);
  });

  it("supports a paginated notifications response", () => {
    const response: NotificationsResponse = {
      data: [],
      meta: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };

    expect(response.data).toHaveLength(0);
    expect(response.meta.page).toBe(1);
  });
});
