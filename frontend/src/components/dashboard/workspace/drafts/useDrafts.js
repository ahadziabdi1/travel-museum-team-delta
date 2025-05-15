import { getDashboardExhibitions } from "@/api/ExhibitionApi";
import { useState, useCallback } from "react";

export function useDraftExhibitions() {
  const [exhibitions, setExhibitions] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchExhibitions = useCallback(async (options = {}) => {
    const {
      page = 1,
      limit = 10,
      search = "",
      ...filters
    } = options;

    const params = {
      page,
      limit,
      search,
      is_published: false, // Drafts only
    };

    // Map dateStatus (Past/Ongoing/Upcoming)
    if (filters.dateStatus && filters.dateStatus !== "all") {
      params.filter = filters.dateStatus;
    }

    console.log("🔍 Fetching DRAFT exhibitions with params:", params);

    setLoading(true);
    setError("");

    try {
      const res = await getDashboardExhibitions(params);
      const { exhibitions: list, totalExhibitions } = res.data;

      setExhibitions(list);
      setTotal(totalExhibitions);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch draft exhibitions");
      setExhibitions([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, []);

  return { exhibitions, total, loading, error, fetchExhibitions };
}
