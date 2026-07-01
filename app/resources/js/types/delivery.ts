export interface PickupPointData {
    id: string;
    name: string;
    address: string;
    phone: string | null;
    opening_hours: string | null;
    description: string | null;
    latitude: number;
    longitude: number;
}

export interface DeliveryMethod {
    type: string;
    label: string;
}

export interface TransportCompanyData {
    id: string;
    name: string;
    description: string | null;
    phone: string | null;
    delivery_methods: DeliveryMethod[];
}

export interface DeliveryOptionsData {
    pickup_points: PickupPointData[];
    transport_companies: TransportCompanyData[];
}

export interface OrderDeliveryInfo {
    delivery_type: 'pickup' | 'transport_company' | null;
    delivery_type_label: string | null;
    delivery_address?: string | null;
    pickup_point_name?: string | null;
    pickup_point_address?: string | null;
    transport_delivery_method?: string;
    transport_delivery_method_label?: string;
    transport_company_name?: string | null;
}
