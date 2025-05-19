import { useState, useEffect, useCallback } from "react";
import { getAvailablePaintings } from "@/api/ExhibitionApi";

export function usePaintingAvailability(exhibitionId, startDate, endDate) {
  const [available, setAvailable] = useState([]);
  const [unavailable, setUnavailable] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getAvailablePaintings(
        exhibitionId,
        startDate,
        endDate,
        1,
        1000
      );
      setAvailable(data.available || []);
      setUnavailable(data.unavailable || []);
    } catch (err) {
      console.error("Painting availability fetch failed:", err);
      setAvailable([]);
      setUnavailable([]);
    } finally {
      setLoading(false);
    }
  }, [exhibitionId, startDate, endDate]);

  useEffect(() => {
    load();
  }, [load]);

  return { available, unavailable, loading };
}
