import { Placemark } from '@pbe/react-yandex-maps';
import { memo, useMemo, useCallback } from 'react';
import type { PickupPointData } from '@/types/pickupPoint';

interface WarehouseMarkerProps {
  warehouse: PickupPointData;
  onClick: (warehouse: PickupPointData) => void;
  iconColor?: string;
  instanceRef?: (ref: ymaps.Placemark) => void; 
}

function WarehouseMarker({ warehouse, onClick, iconColor = '#E31E24', instanceRef }: WarehouseMarkerProps) {
  const handleClick = useCallback(() => {
    onClick(warehouse);
  }, [onClick, warehouse]);

  const balloonContent = useMemo(() => {
    const phone = warehouse.phone;

    return `
    <div style="
      padding: 14px 16px;
      width: 300px;
      font-family: system-ui, -apple-system, sans-serif;
    ">
      <div style="
        font-weight: 600;
        font-size: 15px;
        color: #111827;
        margin-bottom: 8px;
        padding-bottom: 8px;
        border-bottom: 2px solid ${iconColor};
      ">
        ${warehouse.name}
      </div>

      <div style="display: flex; flex-direction: column; gap: 6px;">
        <div style="font-size: 13px; color: #4b5563;">
          ${warehouse.address}
        </div>

        ${warehouse.description ? `
          <div style="font-size: 12px; color: #6b7280;">
            ${warehouse.description}
          </div>
        ` : ''}

        ${warehouse.phone ? `
          <div style="font-size: 13px; color: #374151;">
            <a href="tel:${phone}" style="color: #2563eb; text-decoration: none;">${warehouse.phone}</a>
          </div>
        ` : ''}

        ${warehouse.email ? `
          <div style="font-size: 13px; color: #374151;">
            <a href="mailto:${warehouse.email}" style="color: #2563eb; text-decoration: none;">${warehouse.email}</a>
          </div>
        ` : ''}

        ${warehouse.opening_hours ? `
          <div style="font-size: 12px; color: #6b7280; white-space: pre-line;">
            ${warehouse.opening_hours}
          </div>
        ` : ''}
      </div>
    </div>`;
  }, [warehouse, iconColor]);

  return (
    <Placemark
      instanceRef={instanceRef}
      geometry={[warehouse.lat, warehouse.lan]}
      properties={{ balloonContent }}
      options={{ iconColor }}
      onClick={handleClick}
    />
  );
}

export default memo(WarehouseMarker);
