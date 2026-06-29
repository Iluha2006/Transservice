export interface PickupPointData {
    name: string;
    address: string;
    phone: string | null;
    email: string | null;
    opening_hours: string | null;
    description: string | null;
    latitude: number;
    longitude: number;
    is_active: boolean;
    sort: number;
}
