import { useEffect, useContext } from "react";
import { SocketContext } from "@/context/SocketContext";

const useSocketEvents = (onAnyChange) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    socket.on("userCreated", onAnyChange);
    socket.on("userUpdated", onAnyChange);
    socket.on("userDeleted", onAnyChange);
    socket.on("userToggledBlocked", onAnyChange);

    socket.on("paintingCreated", onAnyChange);
    socket.on("exhibitionCreated", onAnyChange);
    socket.on("reviewCreated", onAnyChange);
    socket.on("museumCreated", onAnyChange);
    socket.on("statistics_updated", onAnyChange);

    return () => {
      socket.off("userCreated", onAnyChange);
      socket.off("userUpdated", onAnyChange);
      socket.off("userDeleted", onAnyChange);
      socket.off("userToggledBlocked", onAnyChange);

      socket.off("paintingCreated", onAnyChange);
      socket.off("exhibitionCreated", onAnyChange);
      socket.off("reviewCreated", onAnyChange);
      socket.off("museumCreated", onAnyChange);
      socket.off("statistics_updated", onAnyChange);
    };
  }, [socket, onAnyChange]);
};

export default useSocketEvents;
