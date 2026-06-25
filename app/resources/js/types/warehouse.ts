export interface WarehouseAddress {
    name: string
    city: string | null
    address: string | null
    address_region: string | null
}

export interface WarehouseCoordinate extends WarehouseAddress {
    coordinates: [number, number]
}
