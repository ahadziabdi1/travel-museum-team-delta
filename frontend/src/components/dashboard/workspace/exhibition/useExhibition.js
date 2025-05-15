import { useState, useCallback } from "react";
import { toast } from "react-toastify";
import { getDashboardExhibitions } from "@/api/ExhibitionApi";

export function useExhibitions() {
  const [exhibitions, setExhibitions] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchExhibitions = useCallback(
    async (page = 1, pageSize = 10, filters = {}, search = "") => {
      setLoading(true);
      setError("");

      try {
        const params = {
          page,
          limit: pageSize,
          search,
          is_published: true, // always true for dashboard section
        };

        // Handle date status filter (mapped to backend's "filter" key)
        if (filters.dateStatus && filters.dateStatus !== "all") {
          params.filter = filters.dateStatus;
        }
        console.log("Fetching exhibitions with params:", params);
        const res = await getDashboardExhibitions(params);
        const { exhibitions: rows, totalExhibitions: count } = res.data;

        setExhibitions(rows);
        setTotal(count);
      } catch {
        toast.error("Failed to fetch exhibitions");
        setError("Failed to fetch exhibitions");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { exhibitions, total, loading, error, fetchExhibitions };
}
