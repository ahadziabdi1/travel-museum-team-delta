import { useMemo } from "react";
import { usePaintingAvailability } from "@/hooks/usePaintingAvailability";

export default function PaintingSelector({
  exhibitionId,
  painting_ids = [],
  attachedPaintings = [],
  start_date,
  end_date
}) {
  const { available, unavailable } = usePaintingAvailability(
    exhibitionId,
    start_date,
    end_date
  );

  return useMemo(() => {
    const allPaintings = [...available, ...unavailable, ...attachedPaintings];
    const allMap = new Map(allPaintings.map(p => [p.painting_id, p]));
    const unavailableMap = new Map(unavailable.map(p => [p.painting_id, p]));

    const attachedItems = painting_ids
      .map(id => allMap.get(id))
      .filter(Boolean)
      .map(p => ({
        ...p,
        isUnavailable: unavailableMap.has(p.painting_id),
        unavailable_ranges: unavailableMap.get(p.painting_id)?.unavailable_ranges || []
      }))
      .sort((a, b) => {
        if (a.isUnavailable !== b.isUnavailable) {
          return Number(a.isUnavailable) - Number(b.isUnavailable);
        }
        return a.painting_id - b.painting_id; // or 0 to preserve current order
      });
      

    const remaining = allPaintings
      .filter(p => !painting_ids.includes(p.painting_id))
      .map(p => ({
        ...p,
        isUnavailable: unavailableMap.has(p.painting_id),
        unavailable_ranges: unavailableMap.get(p.painting_id)?.unavailable_ranges || []
      }));

    const availableItems = remaining.filter(p => !p.isUnavailable);
    const unavailableItems = remaining.filter(p => p.isUnavailable);

    return { attachedItems, availableItems, unavailableItems };
  }, [available, unavailable, attachedPaintings, painting_ids]);
}
