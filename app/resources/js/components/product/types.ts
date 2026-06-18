export interface GridItemData {
    id: string;
    name: string;
    article: string | null;
    supplier: string | null;
    price: number | null;
    stock: number;
    offer_id?: string | null;
}
