export interface CartItemProduct {
    id: string;
    name: string;
    code: string | null;
    image: string | null;
}

export interface CartItem {
    id: number;
    offer_id: string;
    warehouse_id: string | null;
    quantity: number;
    price_amount: number;
    price_currency: string;
    subtotal: number;
    stock: number;
    brand: string | null;
    product: CartItemProduct | null;
    warehouse: string | null;
}

export interface CartData {
    items: CartItem[];
    total: number;
    count: number;
}
