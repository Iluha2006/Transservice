export interface CartItem {
    id: string;
    article: string;
    name: string;
    supplier: string;
    price: number;
    currency: string;
    stock: number;
    delivery_days: number;
    quantity: number; 
}

export interface CartState {
    items: CartItem[];
}