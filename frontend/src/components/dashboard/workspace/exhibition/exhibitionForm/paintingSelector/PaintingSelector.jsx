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

  const { attachedItems, availableItems } = useMemo(() => {
    // Create maps for quick lookup
    const allPaintings = [...available, ...unavailable, ...attachedPaintings];
    const allMap = new Map(allPaintings.map(p => [p.painting_id, p]));
    const unavailableMap = new Map(unavailable.map(p => [p.painting_id, p]));

    // ATTACHED: based on selected painting_ids
    const attached = painting_ids
      .map(id => allMap.get(id))
      .filter(Boolean)
      .map(p => ({
        ...p,
        isUnavailable: unavailableMap.has(p.painting_id),
        unavailable_ranges: unavailableMap.get(p.painting_id)?.unavailable_ranges || []
      }))
      .sort((a, b) => Number(a.isUnavailable) - Number(b.isUnavailable));


    // AVAILABLE: everything else
    const availableList = allPaintings
      .filter(p => !painting_ids.includes(p.painting_id))
      .map(p => ({
        ...p,
        isUnavailable: unavailableMap.has(p.painting_id),
        unavailable_ranges: unavailableMap.get(p.painting_id)?.unavailable_ranges || []
      }))
      .sort((a, b) => {
        // group available first, unavailable last
        if (a.isUnavailable !== b.isUnavailable) {
          return Number(a.isUnavailable) - Number(b.isUnavailable);
        }
        return 1; // maintain insertion order otherwise
      });

    return {
      attachedItems: attached,
      availableItems: availableList
    };
  }, [available, unavailable, attachedPaintings, painting_ids]);

  return { attachedItems, availableItems };
}
