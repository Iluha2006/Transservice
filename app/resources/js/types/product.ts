export interface ProductSpec {
    name: string;
    value: string;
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

export interface Recommendation {
    id: string;
    name: string;
    article: string | null;
    brand: string | null;
    price: number | null;
    image: string | null;
}

export interface ProductDetail {
    id: string;
    name: string;
    article: string | null;
    brand: string | null;
    description: string | null;
    price: number | null;
    original_price: number | null;
    discount_percent: number | null;
    in_stock: boolean;
    stock_quantity: number;
    category_name: string | null;
    country: string | null;
    weight: number | null;
    oem_numbers: string | null;
    specs: ProductSpec[];
    offers: OfferItem[];
    recommendations: Recommendation[];
    offers_total: number;
}
