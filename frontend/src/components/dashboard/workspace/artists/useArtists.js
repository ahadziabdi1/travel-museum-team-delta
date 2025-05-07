import { useCallback, useState } from "react";
import { fetchDashboardArtists } from "@/api/ArtistApi";

export function useArtists() {
  const [artists, setArtists] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchArtists = useCallback(async (page, limit, filters = {}, search = "") => {
    try {
      setLoading(true);
      const params = {
        page,
        limit,
        search,
        ...filters,
      };
      const response = await fetchDashboardArtists(params);
      setArtists(response.artists);
      setTotal(response.pagination?.totalItems || 0);
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Failed to fetch artists");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    artists,
    total,
    loading,
    error,
    fetchArtists,
  };
}
