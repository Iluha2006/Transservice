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


export interface PaginatedResponse<T> {
    path: string;
    data: T[];
    meta: PaginationMeta;
    links: PaginationLinks;
}


