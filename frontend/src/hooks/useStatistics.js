import { useState, useEffect, useContext, useCallback } from "react";
import { SocketContext } from "@/context/SocketContext";
import { getStatistics } from "@/api/StatisticsApi";

export default function useStatistics() {
  const socket = useContext(SocketContext);
  const [stats, setStats]       = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getStatistics();
      setStats(data);
    } catch (err) {
      console.error("Failed to fetch stats", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    const onUpdate = (newStats) => {
      console.log("Realtime stats:", newStats);
      setStats(newStats);
    };
    socket.on("statistics_updated", onUpdate);
    return () => void socket.off("statistics_updated", onUpdate);
  }, [socket]);

  return { stats, loading, error, refresh: fetchStats };
}
