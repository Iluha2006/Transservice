export interface OrderItemData {
    product_name: string;
    product_code: string | null;
    quantity: number;
    price_amount: number;
    total_amount: number;
}

export interface OrderData {
    id: string;
    number: string;
    status: string;
    status_name: string;
    created_at: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string;
    delivery_address: string | null;
    comment: string | null;
    items: OrderItemData[];
    total: number;
}
