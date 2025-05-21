import { useEffect, useContext } from "react";
import { SocketContext } from "@/context/SocketContext";

/**
 * @param {Function|null} onAnyChange - Called for general entity updates (e.g., userCreated, exhibitionCreated)
 * @param {Function|null} onNotificationEvent - Called for notification events (e.g., notificationCreated)
 * @param {Function|null} onStatisticsEvent - Called when statistics are updated
 */
const useSocketEvents = (onAnyChange, onNotificationEvent, onStatisticsEvent) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket || typeof socket.on !== "function") return;

    // General entity events
    const generalEvents = [
      "userCreated",
      "userUpdated",
      "userDeleted",
      "userToggledBlocked",
      "paintingCreated",
      "exhibitionCreated",
      "reviewCreated",
      "museumCreated",
    ];

    generalEvents.forEach((event) => {
      socket.on(event, onAnyChange);
    });

    // Statistics
    if (onStatisticsEvent) {
      socket.on("statistics_updated", onStatisticsEvent);
    }

    // Notifications
    if (onNotificationEvent) {
      socket.on("notificationCreated", onNotificationEvent);
      socket.on("notificationRead", onNotificationEvent);
      socket.on("notificationReplied", onNotificationEvent);
    }

    return () => {
      generalEvents.forEach((event) => {
        socket.off(event, onAnyChange);
      });

      if (onStatisticsEvent) {
        socket.off("statistics_updated", onStatisticsEvent);
      }

      if (onNotificationEvent) {
        socket.off("notificationCreated", onNotificationEvent);
        socket.off("notificationRead", onNotificationEvent);
        socket.off("notificationReplied", onNotificationEvent);
      }

      socket.off("connect");
      socket.offAny();
    };
  }, [socket, onAnyChange, onNotificationEvent, onStatisticsEvent]);
};

export default useSocketEvents;
