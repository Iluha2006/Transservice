import { Map, YMaps } from '@pbe/react-yandex-maps';
import { memo, useRef, useEffect, useCallback, useMemo, forwardRef, useImperativeHandle } from 'react';
import { useMapState } from '@/hooks/useMapState';
import { useWarehousesCache } from '@/hooks/usePickupPoints';
import type { PickupPointData } from '@/types/pickupPoint';
import yandexConfig from '../../config/keyMap.json';
import WarehouseMarker from './WarehouseMarker';

interface WarehouseMapsProps {
  warehouses: PickupPointData[]
}

export type { WarehouseMapsProps };

export interface WarehouseMapsHandle {
  openBalloon: (name: string) => void;
  setCenter: (coords: [number, number]) => void;
}

function WarehouseMapsInner({ warehouses: apiWarehouses }: WarehouseMapsProps, ref: React.Ref<WarehouseMapsHandle>) {
  const mapRef = useRef<ymaps.Map | null>(null);
  const placemarkRefs = useRef<Record<string, ymaps.Placemark>>({});
  const { warehouses } = useWarehousesCache(apiWarehouses);
  const isMounted = useRef(true);

  const center = useMemo<[number, number]>(() =>
    warehouses.length > 0
      ? [warehouses[0].lat, warehouses[0].lan]
      : [55.75, 37.57],
    [warehouses]
  );
  const yandexQuery = useMemo(() => ({ apikey: yandexConfig.YANDEX_KEY }), [])

  const { state: mapState, saveState } = useMapState(center, 9)


  const initialState = useMemo(() => ({
    center: mapState?.center || center,
    zoom: mapState?.zoom || 9,
  }), []);


  const openBalloon = useCallback((name: string) => {
    const placemark = placemarkRefs.current[name];

    if (placemark) {
      placemark.balloon.open();
    }
  }, []);

  const setCenter = useCallback((coords: [number, number]) => {
    if (mapRef.current) {
      mapRef.current.setCenter(coords);
    }
  }, []);

  useImperativeHandle(ref, () => ({ openBalloon, setCenter }), [openBalloon, setCenter]);

  const handleMapLoad = useCallback((ref: ymaps.Map | null) => {
    if (!ref) {
      return;
    }

    mapRef.current = ref;
  }, []);

  const handlePlacemarkRef = useCallback((name: string) => (ref: ymaps.Placemark) => {
    if (ref) {
      placemarkRefs.current[name] = ref;
    }
  }, []);

  useEffect(() => {
    if (mapRef.current && warehouses.length > 1) {
      const coords: [number, number][] = warehouses.map(w => [w.lat, w.lan]);

      mapRef.current.setBounds(coords, {
        checkZoomRange: true,
        zoomMargin: 50,
      } as unknown as ymaps.IMapBoundsOptions);
    }
  }, [warehouses]);

  const handleActionEnd = useCallback(() => {
    if (!mapRef.current) {
      return;
    }

    const newCenter = mapRef.current.getCenter();
    const newZoom = mapRef.current.getZoom();
    saveState(newCenter as [number, number], newZoom);
  }, [saveState]);

  const handleMarkerClick = useCallback((warehouse: PickupPointData) => {
    openBalloon(warehouse.name);
  }, [openBalloon]);

  const handleMapClick = useCallback(() => {
    Object.values(placemarkRefs.current).forEach((placemark) => {
      if (placemark.balloon.isOpen()) {
        placemark.balloon.close();
      }
    });
  }, []);


  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  return (
    <div className="w-full h-full min-h-70 md:min-h-105">
      <YMaps query={yandexQuery}>
        <Map
          instanceRef={handleMapLoad}
          defaultState={initialState}
          modules={[
            "control.ZoomControl",
            "control.FullscreenControl",
            "geoObject.addon.balloon"
          ]}
          className="w-full h-full rounded-md"
          onActionEnd={handleActionEnd}
          onClick={handleMapClick}
        >
          {warehouses.map((warehouse) => (
            <WarehouseMarker
              key={warehouse.name}
              warehouse={warehouse}
              onClick={handleMarkerClick}
              iconColor="#E31E24"
              instanceRef={handlePlacemarkRef(warehouse.name)}
            />
          ))}
        </Map>
      </YMaps>
    </div>
  );
}

const WarehouseMaps = memo(forwardRef( WarehouseMapsInner));

export default WarehouseMaps;
export { WarehouseMaps };
