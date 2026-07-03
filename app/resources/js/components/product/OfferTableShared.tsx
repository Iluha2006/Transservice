import { Check, Copy, PhoneCall, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useProductRequest } from '@/hooks/useProductRequest';
import { appRoutes } from '@/lib/app-routes';
import type { OfferItem } from '@/types/product';
import { DEFAULT_UNIT, formatPrice, stockLabel } from '@/utils/format';

export const INITIAL_OFFERS = 3;

export const columnSortKeys: Record<number, string> = {
    0: 'supplier',
    1: 'article',
    2: 'name',
    4: 'price',
    5: 'stock',
};

interface ProductWithOffers {
    id: string;
    offers: OfferItem[];
}

export function getOffersVisibility<T extends ProductWithOffers>(product: T, expanded: Set<string>) {
    const isExpanded = expanded.has(product.id);
    const visibleOffers = isExpanded ? product.offers : product.offers.slice(0, INITIAL_OFFERS);
    const hiddenCount = product.offers.length - visibleOffers.length;

    return { isExpanded, visibleOffers, hiddenCount } as const;
}

export function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }).catch(() => {
            console.warn('Не удалось скопировать в буфер обмена');
        });
    };

    return (
        <button type="button" onClick={copy}
            className="shrink-0 opacity-40 hover:opacity-100 transition-opacity" title="Копировать артикул">
            {copied ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3 text-ts-text-secondary" />}
        </button>
    );
}

export function WarehouseRow({ item, itemIdx, showProduct, rowSpan, productId }: {
    item: OfferItem;
    itemIdx: number;
    showProduct: boolean;
    rowSpan?: number;
    productId: string;
}) {
    const [qty, setQty] = useState(1);
    const [adding, setAdding] = useState(false);
    const { addToCart } = useAddToCart();
    const productRequest = useProductRequest();

    const handleAddToCart = () => {
        addToCart(item.id, qty, () => {
            setAdding(true);
            setTimeout(() => setAdding(false), 1500);
        }, item.warehouse_id);
    };

    const hasStock = item.stock_quantity > 0;
    const bgClass = itemIdx % 2 === 0 ? 'bg-white' : 'bg-ts-bg-gray';
    const productUrl = appRoutes.productShow.url(productId);

    return (
        <tr className={bgClass}>
            {showProduct && (
                <>
                    <td rowSpan={rowSpan} className={`${bgClass} align-top py-2.5 px-3 text-xs text-ts-brand-blue break-words max-w-[160px]`}>
                        {item.brand}
                    </td>
                    <td rowSpan={rowSpan} className={`sticky left-[120px] z-10 ${bgClass} max-xl:shadow-[2px_0_4px_-2px_rgb(0_0_0/0.15)] align-top py-2.5 px-3 font-mono text-xs text-ts-brand-blue whitespace-nowrap`}>
                        <div className="flex items-center gap-1.5">
                            <span>{item.article}</span>
                            <CopyButton text={item.article} />
                        </div>
                    </td>
                    <td rowSpan={rowSpan} className="align-top py-2.5 px-3 text-xs text-ts-text-primary font-bold break-words">
                        <div className="flex items-center gap-1.5">
                            {item.is_promo && item.discount_percent != null && (
                                <span className="text-[9px] font-bold text-white px-1 py-0.5 rounded bg-ts-brand-red-hover shrink-0">
                                    АКЦИЯ &minus;{item.discount_percent}%
                                </span>
                            )}
                            <a href={productUrl} className="line-clamp-2 hover:text-ts-brand-blue underline underline-offset-2 transition-colors">
                                {item.name}
                            </a>
                        </div>
                    </td>
                </>
            )}
            <td className="py-2.5 px-3 text-xs whitespace-nowrap transition-colors hover:bg-[rgba(26,79,126,0.08)]">
                <span className="text-ts-text-secondary">{item.warehouse ?? '\u2014'}</span>
            </td>
            <td className="py-2.5 px-3 whitespace-nowrap transition-colors hover:bg-[rgba(26,79,126,0.08)]">
                <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-sm text-ts-text-primary">{formatPrice(item.price)}</span>
                    {item.price_type && (
                        <span className="text-[10px] text-ts-text-secondary">{item.price_type.name}</span>
                    )}
                    {item.min_quantity != null && item.min_quantity > 1 && (
                        <span className="text-[10px] text-ts-text-secondary">мин. {item.min_quantity} {item.unit_short_name ?? DEFAULT_UNIT}</span>
                    )}
                </div>
            </td>
            <td className="py-2.5 px-3 text-xs whitespace-nowrap transition-colors hover:bg-[rgba(26,79,126,0.08)]">
                <span className={item.stock_quantity > 0 ? 'text-ts-brand-blue font-medium' : 'text-ts-text-secondary'}>
                    {stockLabel(item.stock_quantity, item.unit_short_name)}
                </span>
            </td>
            <td className="py-2.5 px-3 transition-colors hover:bg-[rgba(26,79,126,0.08)]">
                <div className="flex items-center gap-1 justify-end">
                    {hasStock ? (
                        <>
                            <div className="flex items-center border border-ts-border-input rounded overflow-hidden text-xs">
                                <button className="px-2 py-1.5 hover:bg-ts-bg-gray leading-none"
                                    onClick={() => setQty(Math.max(1, qty - 1))}>&minus;</button>
                                <span className="px-3 py-1.5 min-w-[2.5rem] text-center leading-none">{qty}</span>
                                <button className="px-2 py-1.5 hover:bg-ts-bg-gray leading-none"
                                    onClick={() => setQty(qty + 1)}>+
                                </button>
                            </div>
                            <button onClick={handleAddToCart}
                                className={`flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white rounded whitespace-nowrap leading-none transition-colors ${adding ? 'bg-ts-brand-red' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                                {adding ? <Check className="w-3 h-3 shrink-0" /> : <ShoppingCart className="w-3 h-3 shrink-0" />}
                                <span className="w-[74px] inline-block text-center">{adding ? 'Добавлено' : 'В корзину'}</span>
                            </button>
                        </>
                    ) : (
                        <button onClick={() => productRequest.open({
                            productName: item.name,
                            productArticle: item.article,
                            warehouse: item.warehouse,
                            unitShortName: item.unit_short_name,
                        })}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white rounded whitespace-nowrap leading-none transition-colors bg-ts-brand-blue hover:bg-ts-brand-blue-hover">
                            <PhoneCall className="w-3 h-3 shrink-0"/>
                            <span>Отправить запрос</span>
                        </button>
                    )}
                </div>
            </td>
        </tr>
    );
}

export function WarehouseCard({ item }: { item: OfferItem }) {
    const [adding, setAdding] = useState(false);
    const { addToCart } = useAddToCart();
    const productRequest = useProductRequest();

    const handleAddToCart = () => {
        addToCart(item.id, 1, () => {
            setAdding(true);
            setTimeout(() => setAdding(false), 1500);
        }, item.warehouse_id);
    };

    const hasStock = item.stock_quantity > 0;

    return (
        <div className="flex items-center justify-between py-3 border-t first:border-t-0 border-ts-border-input">
            <div className="flex-1 min-w-0">
                <p className="text-xs text-ts-text-secondary mb-1">
                    {item.warehouse ?? '\u2014'}
                </p>
                <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-sm text-ts-text-primary">{formatPrice(item.price)}</span>
                    {item.price_type && (
                        <span className="text-[10px] text-ts-text-secondary">{item.price_type.name}</span>
                    )}
                </div>
                <span className={`text-sm ${hasStock ? 'text-ts-brand-blue font-semibold' : 'text-ts-text-secondary'}`}>
                    {stockLabel(item.stock_quantity, item.unit_short_name)}
                </span>
            </div>
            {hasStock ? (
                <button onClick={handleAddToCart}
                    className={`shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-white rounded transition-colors ml-3 w-[118px] ${adding ? 'bg-ts-brand-red' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                    {adding ? <Check className="w-3.5 h-3.5 shrink-0" /> : <ShoppingCart className="w-3.5 h-3.5 shrink-0" />}
                    <span className="w-[74px] inline-block text-center">{adding ? 'Добавлено' : 'В корзину'}</span>
                </button>
            ) : (
                <button onClick={() => productRequest.open({
                    productName: item.name,
                    productArticle: item.article,
                    warehouse: item.warehouse,
                    unitShortName: item.unit_short_name,
                })}
                    className="shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-white rounded transition-colors ml-3 bg-ts-brand-blue hover:bg-ts-brand-blue-hover">
                    <PhoneCall className="w-3.5 h-3.5 shrink-0"/>
                    <span>Отправить запрос</span>
                </button>
            )}
        </div>
    );
}
