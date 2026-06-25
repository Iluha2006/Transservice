import { useMemo } from 'react'
import type { WarehouseAddress, WarehouseCoordinate } from '@/types/warehouse'

const cityCoordinates: Record<string, [number, number]> = {
  Москва: [55.75, 37.57],
  'Санкт-Петербург': [59.93, 30.33],
  Екатеринбург: [56.84, 60.65],
}

function getWarehouseCoordinates(
  warehouse: WarehouseAddress,
): [number, number] {
  if (warehouse.city && cityCoordinates[warehouse.city]) {
    return cityCoordinates[warehouse.city]
  }

  const matchedCity = Object.keys(cityCoordinates).find((city) =>
    warehouse.name.includes(city),
  )

  if (matchedCity) {
    return cityCoordinates[matchedCity]
  }

  return cityCoordinates['Москва']
}

export function useWarehouseCoordinates(
  warehouses: WarehouseAddress[],
): WarehouseCoordinate[] {
  return useMemo(
    () =>
      warehouses.map((warehouse) => ({
        ...warehouse,
        coordinates: getWarehouseCoordinates(warehouse),
      })),
    [warehouses],
  )
}
