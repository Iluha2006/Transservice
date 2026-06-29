
import { useState, useCallback } from 'react';

const MAP_STATE_KEY = 'map_state';

interface MapState {
  center: [number, number];
  zoom: number;
}

export function useMapState(defaultCenter: [number, number], defaultZoom: number = 9) {

  const loadState = (): MapState => {
    try {
      const saved = localStorage.getItem(MAP_STATE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        return {
          center: parsed.center || defaultCenter,
          zoom: parsed.zoom || defaultZoom,
        };
      }
    } catch {
      // ignore corrupted localStorage
    }

    return { center: defaultCenter, zoom: defaultZoom };
  };

  const [state, setState] = useState<MapState>(loadState);


  const saveState = useCallback((center: [number, number], zoom: number) => {
    const newState = { center, zoom };
    setState(newState);
    localStorage.setItem(MAP_STATE_KEY, JSON.stringify(newState));
  }, []);

  return { state, saveState };
}