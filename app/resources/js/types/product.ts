export interface Product {
    id: string;
    offer_id: string;
    name: string;
    article: string;
    supplier: string;
    price: number;
    stock: number;
    delivery_days: number;
    currency: string;
}

export interface Recommendation {
    id: string;
    offer_id: string;
    name: string;
    article: string | null;
    brand: string | null;
    price: number | null;
    image: string | null;
}

export interface PaginationMeta {
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
    from: number | null;
    to: number | null;
}

export interface PaginationLinks {
    prev: string | null;
    next: string | null;
}

export interface ProductSpec {
    name: string;
    value: string;
    unit: string | null;
}

export interface PriceType {
    id: string;
    name: string;
    currency: string | null;
    description: string | null;
    is_default: boolean;
}

export interface WarehouseStock {
    warehouse_name: string;
    warehouse_city: string | null;
    quantity: number;
}

export interface OfferItem {
    id: string;
    brand: string;
    article: string;
    name: string;
    price: number;
    stock_quantity: number;
    warehouse: string | null;
    is_promo: boolean;
    discount_percent: number | null;
    original_price: number | null;
    price_type: PriceType | null;
    min_quantity: number | null;
    warehouse_stocks: WarehouseStock[];
}

export interface Manufacturer {
    name: string;
    short_name: string | null;
    inn: string | null;
    kpp: string | null;
    ogrn: string | null;
    legal_address_full: string | null;
    country: string | null;
}

export interface ProductVariant {
    id: string;
    name: string;
    code: string | null;
    barcode: string | null;
}

export interface ProductComponent {
    id: string;
    name: string;
    article: string | null;
    quantity: number;
}

export interface CustomAttribute {
    key: string;
    value: string;
}

export interface ProductDetail {
    id: string;
    name: string;
    article: string | null;
    brand: string | null;
    country: string | null;
    oem_numbers: string | null;
    weight: number | null;
    dimensions_length: number | null;
    dimensions_width: number | null;
    dimensions_height: number | null;
    unit_short_name: string | null;
    tax_rate: number | null;
    price: number | null;
    original_price: number | null;
    discount_percent: number | null;
    in_stock: boolean;
    stock_quantity: number;
    offers_total: number;
    description: string | null;
    category_name: string | null;
    offers: OfferItem[];
    recommendations: Recommendation[];
    specs: ProductSpec[];
    manufacturer: Manufacturer | null;
    variants: ProductVariant[];
    components: ProductComponent[];
    custom_attributes: CustomAttribute[];
}

export interface PaginatedResponse<T> {
    path: string;
    data: T[];
    meta: PaginationMeta;
    links: PaginationLinks;
}


