import { useState, useEffect } from 'react';
import type { PickupPointData } from '@/types/pickupPoint';

const picpoints_key = 'pickup_points';
const CACHE_TTL = 24 * 60 * 60 * 1000; 

interface CachedWarehouses {
  data: PickupPointData[];
  timestamp: number;
}

export function useWarehousesCache(apiWarehouses: PickupPointData[]) {
  const [warehouses, setWarehouses] = useState<PickupPointData[]>(() => {
    try {
      const saved = localStorage.getItem(picpoints_key);

      if (saved) {
        const cached: CachedWarehouses = JSON.parse(saved);
        
        if (Date.now() - cached.timestamp < CACHE_TTL) {
          return cached.data;
        }
      }
    } catch {
      // ignore
    }
    
    return apiWarehouses;
  });


  useEffect(() => {
    if (apiWarehouses.length > 0) {

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWarehouses(apiWarehouses); 

      const cached: CachedWarehouses = {
        data: apiWarehouses,
        timestamp: Date.now()
      };
     
      try {
        localStorage.setItem(picpoints_key, JSON.stringify(cached));
      } catch {
        // ignore
      }
    }
  }, [apiWarehouses]);

 


 

  return { warehouses};
}