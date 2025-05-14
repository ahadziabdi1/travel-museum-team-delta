// src/components/dashboard/exhibitions/useExhibitions.js
import { useState, useCallback } from "react";
import { getDashboardExhibitions as fetchDashboardExhibitions }
  from "@/api/ExhibitionApi";

export function useExhibitions() {
  const [exhibitions, setExhibitions] = useState([]);
  const [total,        setTotal]      = useState(0);
  const [loading,      setLoading]    = useState(false);
  const [error,        setError]      = useState("");

  const fetchExhibitions = useCallback(
    async (options = {}) => {
      const {
        page   = 1,
        limit  = 10,
        search = "",
        ...filters
      } = options;

      setLoading(true);
      setError("");

      try {
        const params = { page, limit, search, ...filters };
        const res = await fetchDashboardExhibitions(params);
        const { exhibitions: list, totalExhibitions } = res.data;

        setExhibitions(list);
        setTotal(totalExhibitions);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch exhibitions");
        setExhibitions([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { exhibitions, total, loading, error, fetchExhibitions };
}
