import { useState, useEffect, useContext, useCallback } from "react";
import { SocketContext } from "@/context/SocketContext";
import { getCuratorStats } from "@api/StatisticsApi";

export default function useCuratorStatistics(currentUserId) {
    const socket = useContext(SocketContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchStats = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await getCuratorStats();
            const data = response.data || [];
            const curator = data.find(item => item.user_id === currentUserId);
            if (curator) {
                setStats({
                    exhibitions: curator.exhibitions_count,
                    paintings: curator.paintings_count,
                    artists: curator.artists_count,
                });
            } else {
                setStats(null);
            }
        } catch (err) {
            console.error("Failed to fetch curator stats", err);
            setError(err);
        } finally {
            setLoading(false);
        }
    }, [currentUserId]);


    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    useEffect(() => {
        const onUpdate = (newStats) => {
            const curator = newStats.find(item => item.user_id === currentUserId);
            if (curator) {
                setStats({
                    exhibitions: curator.exhibitions_count,
                    paintings: curator.paintings_count,
                    artists: curator.artists_count,
                });
            }
        };
        socket.on("statistics_updated", onUpdate);
        return () => void socket.off("statistics_updated", onUpdate);
    }, [socket, currentUserId]);

    return { stats, loading, error, refresh: fetchStats };
}
