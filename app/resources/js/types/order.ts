import type {OrderDeliveryInfo} from '@/types/delivery';

export interface OrderItemData {
    product_name: string;
    product_code: string | null;
    quantity: number;
    price_amount: number;
    total_amount: number;
}

export interface StatusHistoryEntryData {
    status: string;
    status_name: string;
    changed_at: string;
    changed_by: string | null;
    comment: string | null;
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
    items_count: number;
    total: number;
    can_cancel: boolean;
    delivery: OrderDeliveryInfo | null;
}

export interface LinkedDocumentData {
    id: string;
    number: string;
    type: string;
    type_name: string;
    external_id: string | null;
}

export interface OrderDetailData extends OrderData {
    updated_at: string;
    delivery_tracking_number: string | null;
    delivery_cost: number;
    payment_type: string | null;
    payment_status: string | null;
    subtotal: number;
    discount_amount: number;
    can_refund: boolean;
    status_history: StatusHistoryEntryData[];
    linked_documents: LinkedDocumentData[];
}
