import { Check, Copy, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import type { SearchType } from '@/components/SearchBar';
import { useAddToCart } from '@/hooks/useAddToCart';
import { appRoutes } from '@/lib/app-routes';
import type { OfferItem } from '@/types/product';
import type { SearchProduct } from '@/types/search';
import { formatPrice, stockLabel } from '@/utils/format';

interface SearchGridProps {
    items: SearchProduct[];
    analogues?: SearchProduct[];
    searchType?: SearchType | null;
}

function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }).catch(() => {});
    };

    return (
        <button type="button" onClick={copy}
            className="shrink-0 opacity-40 hover:opacity-100 transition-opacity" title="Копировать артикул">
            {copied ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3 text-ts-text-secondary" />}
        </button>
    );
}

function WarehouseRow({ item, itemIdx, showProduct, rowSpan, productId }: {
    item: OfferItem;
    itemIdx: number;
    showProduct: boolean;
    rowSpan?: number;
    productId: string;
}) {
    const [qty, setQty] = useState(1);
    const [adding, setAdding] = useState(false);
    const { addToCart } = useAddToCart();

    const handleAddToCart = () => {
        addToCart(item.id, qty, () => {
            setAdding(true);
            setTimeout(() => setAdding(false), 1500);
        }, item.warehouse_id);
    };

    const bgClass = itemIdx % 2 === 0 ? 'bg-white' : 'bg-ts-bg-gray';
    const productUrl = appRoutes.productShow.url(productId);

    return (
        <tr className={bgClass}>
            {showProduct && (
                <>
                    <td rowSpan={rowSpan} className={`sticky left-0 z-10 ${bgClass} align-top py-2.5 px-3 text-xs whitespace-nowrap text-ts-brand-blue`}>
                        {item.brand}
                    </td>
                    <td rowSpan={rowSpan} className={`sticky left-[120px] z-10 ${bgClass} max-xl:shadow-[2px_0_4px_-2px_rgb(0_0_0/0.15)] align-top py-2.5 px-3 font-mono text-xs text-ts-brand-blue whitespace-nowrap`}>
                        <div className="flex items-center gap-1.5">
                            <span>{item.article}</span>
                            <CopyButton text={item.article} />
                        </div>
                    </td>
                    <td rowSpan={rowSpan} className="align-top py-2.5 px-3 text-xs text-ts-text-primary font-bold max-w-[320px]">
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
                        <span className="text-[10px] text-ts-text-secondary">мин. {item.min_quantity} шт</span>
                    )}
                </div>
            </td>
            <td className="py-2.5 px-3 text-xs whitespace-nowrap transition-colors hover:bg-[rgba(26,79,126,0.08)]">
                <span className={item.stock_quantity > 0 ? 'text-ts-brand-blue font-medium' : 'text-ts-text-secondary'}>
                    {stockLabel(item.stock_quantity)}
                </span>
            </td>
            <td className="py-2.5 px-3 transition-colors hover:bg-[rgba(26,79,126,0.08)]">
                <div className="flex items-center gap-1">
                    <div className="flex items-center border border-ts-border-input rounded overflow-hidden text-xs">
                        <button className="px-2 py-1.5 hover:bg-ts-bg-gray leading-none"
                            onClick={() => setQty(Math.max(1, qty - 1))}>&minus;</button>
                        <span className="px-3 py-1.5 min-w-[2.5rem] text-center leading-none">{qty}</span>
                        <button className="px-2 py-1.5 hover:bg-ts-bg-gray leading-none"
                            onClick={() => setQty(qty + 1)}>+
                        </button>
                    </div>
                    <button onClick={handleAddToCart}
                        className={`flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white rounded whitespace-nowrap leading-none transition-colors w-[110px] ${adding ? 'bg-ts-color-brand-red' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                        {adding ? <Check className="w-3 h-3 shrink-0" /> : <ShoppingCart className="w-3 h-3 shrink-0" />}
                        <span className="w-[68px] inline-block text-center">{adding ? 'Добавлено' : 'В корзину'}</span>
                    </button>
                </div>
            </td>
        </tr>
    );
}

function SearchResultsTable({ products }: { products: SearchProduct[] }) {
    const totalOffers = products.reduce((sum, p) => sum + p.offers.length, 0);

    if (totalOffers === 0) {
        return null;
    }

    return (
        <div className="overflow-x-auto rounded-lg border border-ts-border-input md:block hidden">
            <table className="w-full text-sm border-collapse">
                <thead>
                    <tr className="bg-ts-brand-blue text-white">
                        {['Производитель', 'Артикул', 'Наименование', 'Склад', 'Цена', 'Наличие', ''].map((col, i) => (
                            <th key={i} className={`py-3 px-3 text-xs font-semibold text-left whitespace-nowrap ${
                                i === 0
                                    ? 'sticky left-0 z-20 bg-ts-brand-blue'
                                    : i === 1
                                        ? 'sticky left-[120px] z-20 bg-ts-brand-blue max-xl:shadow-[2px_0_4px_-2px_rgb(0_0_0/0.15)]'
                                        : ''
                            }`}>{col}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {products.flatMap((product) =>
                        product.offers.map((item, i) => (
                            <WarehouseRow
                                key={`${product.id}-${item.id}-${item.warehouse ?? 'now'}`}
                                item={item}
                                itemIdx={i}
                                showProduct={i === 0}
                                rowSpan={i === 0 ? product.offers.length : undefined}
                                productId={product.id}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

function WarehouseCard({ item }: { item: OfferItem }) {
    const [adding, setAdding] = useState(false);
    const { addToCart } = useAddToCart();

    const handleAddToCart = () => {
        addToCart(item.id, 1, () => {
            setAdding(true);
            setTimeout(() => setAdding(false), 1500);
        }, item.warehouse_id);
    };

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
                <span className={`text-sm ${item.stock_quantity > 0 ? 'text-ts-brand-blue font-semibold' : 'text-ts-text-secondary'}`}>
                    {stockLabel(item.stock_quantity)}
                </span>
            </div>
            <button onClick={handleAddToCart}
                className={`shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-white rounded transition-colors ml-3 w-[118px] ${adding ? 'bg-ts-color-brand-red' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                {adding ? <Check className="w-3.5 h-3.5 shrink-0" /> : <ShoppingCart className="w-3.5 h-3.5 shrink-0" />}
                <span className="w-[74px] inline-block text-center">{adding ? 'Добавлено' : 'В корзину'}</span>
            </button>
        </div>
    );
}

function ProductMobileGroup({ product }: { product: SearchProduct }) {
    const productUrl = appRoutes.productShow.url(product.id);

    return (
        <div className="bg-white border border-ts-border-input rounded-lg p-4">
            <p className="font-bold text-sm text-ts-text-primary mb-1 flex items-center gap-2 flex-wrap">
                <a href={productUrl} className="hover:text-ts-brand-blue underline underline-offset-2 transition-colors">
                    {product.name}
                </a>
            </p>
            <p className="font-mono text-xs text-ts-brand-blue font-semibold mb-1 flex items-center gap-1">
                <span>{product.code}</span>
                {product.code && <CopyButton text={product.code} />}
            </p>
            {product.brand && (
                <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold text-xs text-ts-brand-blue">{product.brand}</span>
                </div>
            )}
            <div>
                {product.offers.map((item, i) => (
                    <WarehouseCard key={`${item.id}-${item.warehouse ?? 'now'}-${i}`} item={item} />
                ))}
            </div>
        </div>
    );
}

export function SearchGrid({ items, analogues, searchType }: SearchGridProps) {
    if (!items || items.length === 0) {
        return null;
    }

    const showsAnalogueSection = searchType === 'exact_number' && analogues && analogues.length > 0;

    return (
        <div className="space-y-4">
            <div className="hidden md:block">
                <SearchResultsTable products={items} />
            </div>

            <div className="block md:hidden space-y-3">
                {items.map((product) => (
                    <ProductMobileGroup key={product.id} product={product} />
                ))}
            </div>

            {showsAnalogueSection && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold text-ts-text-primary mb-4">
                        Аналоги
                        <span className="ml-2 text-sm font-normal text-ts-text-secondary">
                            ({analogues.length})
                        </span>
                    </h3>

                    <div className="hidden md:block">
                        <SearchResultsTable products={analogues} />
                    </div>

                    <div className="block md:hidden space-y-3">
                        {analogues.map((product) => (
                            <ProductMobileGroup key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
