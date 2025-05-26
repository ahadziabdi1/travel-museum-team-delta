import { useState, useCallback } from "react";
import {
  getStatusesByPaintingId,
  createStatusForPainting,
  deleteStatus
} from "@/api/PaintingStatusApi";

export function useLogistics(paintingId) {
  const [statuses, setStatuses] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchStatuses = useCallback(
    async ({ page = 1, limit = 10, status = "" } = {}) => {
      if (!paintingId) return;
      setLoading(true);
      setError("");

      try {
        const res = await getStatusesByPaintingId(paintingId, {
          page,
          limit,
          status
        });
        setStatuses(res.data.statuses || []);
        setTotal(res.data.total || 0);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch painting statuses");
        setStatuses([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    [paintingId]
  );

  const addStatus = async (payload) => {
    await createStatusForPainting(paintingId, payload);
    await fetchStatuses();
  };

  const removeStatus = async (statusId) => {
    await deleteStatus(statusId);
    await fetchStatuses();
  };

  return {
    statuses,
    total,
    loading,
    error,
    fetchStatuses,
    addStatus,
    removeStatus
  };
}
