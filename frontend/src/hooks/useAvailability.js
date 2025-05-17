import { useState, useEffect, useCallback } from "react";
import { getExhibitionById, getAvailablePaintings } from "@/api/ExhibitionApi";

export function useAvailability(exhibitionId, isoStart, isoEnd) {
  const [attached, setAttached]     = useState([]);
  const [available, setAvailable]   = useState([]);
  const [unavailable, setUnavailable] = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);

  const reload = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      // 1) fetch available/unavailable
      const { data: { available: avail = [], unavailable: unavail = [] } } =
        await getAvailablePaintings(
          exhibitionId,
          isoStart,
          isoEnd
        );

      setAvailable(avail.map(p => ({ ...p, isUnavailable: false })));
      setUnavailable(unavail.map(p => ({ ...p, isUnavailable: true })));

      // 2) if editing, fetch attached
      if (exhibitionId) {
        const { data: ex } = await getExhibitionById(exhibitionId);
        setAttached(ex.paintings || []);
      } else {
        setAttached([]);
      }
    } catch (err) {
      console.error("[useAvailability] error", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [exhibitionId, isoStart, isoEnd]);

  // initial load + whenever exhibitionId changes
  useEffect(() => {
    reload();
  }, [reload]);

  return { attached, available, unavailable, loading, error, reload };
}
