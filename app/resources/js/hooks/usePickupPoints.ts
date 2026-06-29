import { useState, useEffect, useMemo } from 'react';
import type { PickupPointData } from '@/types/pickupPoint';

const PICKUP_POINTS_KEY = 'pickup_points';
const CACHE_TTL = 24 * 60 * 60 * 1000;

interface CachedWarehouses {
  data: PickupPointData[];
  timestamp: number;
}

export function useWarehousesCache(apiWarehouses: PickupPointData[]) {
  const [cached] = useState<PickupPointData[] | null>(() => {
    try {
      const saved = localStorage.getItem(PICKUP_POINTS_KEY);

      if (saved) {
        const parsed: CachedWarehouses = JSON.parse(saved);

        if (Date.now() - parsed.timestamp < CACHE_TTL) {
          return parsed.data;
        }
      }
    } catch {
      // ignore corrupted localStorage
    }

    return null;
  });

  const warehouses = useMemo(
    () => (cached && cached.length > 0 ? cached : apiWarehouses),
    [cached, apiWarehouses],
  );

  useEffect(() => {
    if (apiWarehouses.length > 0) {
      const data: CachedWarehouses = {
        data: apiWarehouses,
        timestamp: Date.now(),
      };

      try {
        localStorage.setItem(PICKUP_POINTS_KEY, JSON.stringify(data));
      } catch {
        // ignore quota exceeded
      }
    }
  }, [apiWarehouses]);

  return { warehouses };
}
