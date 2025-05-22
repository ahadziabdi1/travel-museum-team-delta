import { useState, useCallback } from "react";
import {
  getNotifications,
  markAsRead,
  replyToNotification,
  deleteNotification as apiDeleteNotification,
} from "@/api/NotificationsApi";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchNotifications = useCallback(
    async (page = 1, pageSize = 10, filters = {}, search = "") => {
      setLoading(true);
      setError("");

      try {
        const params = { page, limit: pageSize, search, ...filters };
        const { notifications, pagination } = await getNotifications(params);
        setNotifications(notifications);
        setTotal(pagination.totalItems);
      } catch {
        setError("Failed to fetch notifications");
        setNotifications([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleMarkAsRead = async (notif) => {
    if (notif?.notification_id && !notif.read) {
      await markAsRead(notif.notification_id);
      await fetchNotifications();
    }
  };

  const handleSaveNotification = async (payload) => {
    if (payload?.notification_id) {
      await replyToNotification(payload.notification_id, payload.reply);
      await fetchNotifications();
    }
  };

  const handleDeleteNotification = async (
    notificationId,
    page = 1,
    pageSize = 10,
    filters = {},
    search = ""
  ) => {
    if (!notificationId) return;
    await apiDeleteNotification(notificationId);
    await fetchNotifications(page, pageSize, filters, search);
  };

  return {
    notifications,
    total,
    loading,
    error,
    fetchNotifications,
    handleSaveNotification,
    handleMarkAsRead,
    handleDeleteNotification, 
  };
}
