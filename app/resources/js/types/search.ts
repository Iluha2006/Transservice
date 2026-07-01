import type { OfferItem } from '@/types/product';

export interface SearchProduct {
    id: string;
    name: string;
    code: string | null;
    barcode: string | null;
    brand: string | null;
    category: string | null;
    image: string | null;
    min_price: number | null;
    in_stock: boolean;
    stock_quantity: number;
    offer_id: string | null;
    unit_short_name?: string | null;
    offers: OfferItem[];
    analogues: SearchProduct[];
}
