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
}

export interface ProductDetail {
    id: string;
    name: string;
    article: string | null;
    brand: string | null;
    country: string | null;
    oem_numbers: string | null;
    weight: number | null;
    price: number | null;
    original_price: number | null;
    discount_percent: number | null;
    in_stock: boolean;
    stock_quantity: number;
    offers_total: number;
    offers: OfferItem[];
    recommendations: Recommendation[];
    specs: ProductSpec[];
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
}

export interface PaginatedResponse<T> {
    path: string;
    data: T[];
    meta: PaginationMeta;
    links: PaginationLinks;
}


