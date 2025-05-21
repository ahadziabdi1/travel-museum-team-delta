import { useEffect, useContext } from "react";
import { SocketContext } from "@/context/SocketContext";

const useSocketEvents = (onAnyChange, onNotificationEvent, onStatisticsEvent) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket || typeof socket.on !== "function") return;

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

    if (onStatisticsEvent) {
      socket.on("statistics_updated", onStatisticsEvent);
    }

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
