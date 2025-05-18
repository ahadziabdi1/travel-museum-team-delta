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
    const unavailableMap = new Map(
      (unavailable || []).map(p => [p.painting_id, p])
    );

    const attached = attachedPaintings.map(p => ({
      ...p,
      isUnavailable: unavailableMap.has(p.painting_id),
      unavailable_ranges: unavailableMap.get(p.painting_id)?.unavailable_ranges || []
    }));

    const dedupedAvailable = [
      ...available,
      ...unavailable.filter(p => !available.some(a => a.painting_id === p.painting_id))
    ]
      .filter(p => !painting_ids.includes(p.painting_id))
      .map(p => ({
        ...p,
        isUnavailable: unavailableMap.has(p.painting_id),
        unavailable_ranges: unavailableMap.get(p.painting_id)?.unavailable_ranges || []
      }))
      .sort((a, b) => Number(a.isUnavailable) - Number(b.isUnavailable));

    return {
      attachedItems: attached,
      availableItems: dedupedAvailable
    };
  }, [available, unavailable, painting_ids, attachedPaintings]);

  return { attachedItems, availableItems };
}
