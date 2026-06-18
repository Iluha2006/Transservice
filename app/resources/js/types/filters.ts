export interface ProductFilters {
    sort_by?: string;
    sort_dir?: string;
    price_min?: number;
    price_max?: number;
    category_id?: string;   
    partner_id?: string;   
    warehouse_id?: string;  
    per_page?: number;
    page?: number;
}

export interface CategoryOption {
    value: string;  
    label: string;
}

export interface PartnerOption {
    value: string;  
    label: string;
}

export interface WarehouseOption {
    value: string;  
    label: string;
}

export interface SortOption {
    value: string;
    label: string;
}

export interface PriceRange {
    min: number;
    max: number;
}