export interface Product {
    id: string;
    name: string;
    article: string;
    supplier: string;
    price: number;
    stock: number;
    delivery_days: number;
    currency: string;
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


