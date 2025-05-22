import { useState, useCallback } from "react";
import { fetchDashboardArtists } from "@/api/ArtistApi";

export function useArtists() {
  const [artists, setArtists] = useState([]);
  const [total,   setTotal]   = useState(0);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const fetchArtists = useCallback(
    async (page = 1, pageSize = 10, filters = {}, search = "") => {
      setLoading(true);
      setError("");

      try {
        const cleanFilters = Object.fromEntries(
          Object.entries(filters).filter(([, v]) => v !== undefined && v !== null && v !== "")
        );
        const params = { page, limit: pageSize, search, ...cleanFilters };        
        const { artists, pagination } = await fetchDashboardArtists(params);
        setArtists(artists);
        setTotal(pagination.totalItems);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch artists");
        setArtists([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { artists, total, loading, error, fetchArtists };
}
