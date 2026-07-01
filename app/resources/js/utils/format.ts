export const DEFAULT_UNIT = 'шт';

export function formatPrice(price: number | null | undefined, currency?: string): string {
    if (price == null) {
        return '—';
    }

    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: currency ?? 'RUB',
        minimumFractionDigits: 0,
    }).format(price);
}

export function stockLabel(qty: number, unit?: string | null): string {
    if (qty <= 0) {
        return 'Нет';
    }

    return `${qty} ${unit ?? DEFAULT_UNIT}.`;
}

export function warehousePlural(n: number): string {
    const mod10 = n % 10;
    const mod100 = n % 100;

    if (mod10 === 1 && mod100 !== 11) {
        return 'склад';
    }

    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
        return 'склада';
    }

    return 'складов';
}
