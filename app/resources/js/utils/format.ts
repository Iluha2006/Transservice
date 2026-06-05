export function formatPrice(price: number | null | undefined): string {
    if (price == null) {
        return '—';
    }

    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0,
    }).format(price);
}

export function stockLabel(qty: number): string {
    if (qty <= 0) {
        return 'Нет';
    }

    return `${qty} шт.`;
}
