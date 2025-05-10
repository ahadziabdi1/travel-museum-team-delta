// src/components/dashboard/paintings/usePaintings.js
import { useState, useCallback } from "react";
import { fetchDashboardPaintings } from "@/api/PaintingApi";

export function usePaintings() {
  const [paintings, setPaintings] = useState([]);
  const [total,     setTotal]     = useState(0);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");

  const fetchPaintings = useCallback(
    /**
     * @param {{ page?: number, limit?: number, search?: string, [filterKey: string]: any }} options
     */
    async (options = {}) => {
      const {
        page   = 1,
        limit  = 10,
        search = "",
        ...filters       // any other keys become filters (e.g. artistId, style)
      } = options;

      setLoading(true);
      setError("");

      try {
        const params = { page, limit, search, ...filters };
        const { paintings, pagination } = await fetchDashboardPaintings(params);

        setPaintings(paintings);
        setTotal(pagination.totalItems);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch paintings");
        setPaintings([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { paintings, total, loading, error, fetchPaintings };
}
