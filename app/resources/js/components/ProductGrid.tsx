import { ArrowDown, ArrowUp, ArrowUpDown, Check, ChevronDown, ChevronUp, Copy, ShoppingCart } from 'lucide-react';
import { memo, useCallback, useState } from 'react';
import { useAddToCart } from '@/hooks/useAddToCart';
import { appRoutes } from '@/lib/app-routes';
import type { OfferItem, Product } from '@/types/product';
import { formatPrice, stockLabel, warehousePlural } from '@/utils/format';

const INITIAL_OFFERS = 3;

function getOffersVisibility(product: Product, expanded: Set<string>) {
    const isExpanded = expanded.has(product.id);
    const visibleOffers = isExpanded ? product.offers : product.offers.slice(0, INITIAL_OFFERS);
    const hiddenCount = product.offers.length - visibleOffers.length;

    return { isExpanded, visibleOffers, hiddenCount } as const;
}

const columnSortKeys: Record<number, string> = {
    0: 'supplier',
    1: 'article',
    2: 'name',
    4: 'price',
    5: 'stock',
};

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
                        className={`flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white rounded whitespace-nowrap leading-none transition-colors w-[110px] ${adding ? 'bg-ts-brand-red' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                        {adding ? <Check className="w-3 h-3 shrink-0" /> : <ShoppingCart className="w-3 h-3 shrink-0" />}
                        <span className="w-[68px] inline-block text-center">{adding ? 'Добавлено' : 'В корзину'}</span>
                    </button>
                </div>
            </td>
        </tr>
    );
}

function ProductsTable({ products, sortBy, sortDir, onSort, expanded, onToggleExpand }: {
    products: Product[];
    sortBy?: string;
    sortDir?: string;
    onSort?: (field: string) => void;
    expanded: Set<string>;
    onToggleExpand: (id: string) => void;
}) {
    const totalOffers = products.reduce((sum, p) => sum + p.offers.length, 0);

    if (totalOffers === 0) {
        return null;
    }

    const headers = ['Производитель', 'Артикул', 'Наименование', 'Склад', 'Цена', 'Наличие', ''];

    return (
        <div className="overflow-x-auto rounded-lg border border-ts-border-input md:block hidden">
            <table className="w-full text-sm border-collapse">
                <thead>
                    <tr className="bg-ts-bg-gray text-ts-text-primary text-sm">
                        {headers.map((col, i) => {
                            const sortKey = columnSortKeys[i];
                            const isSortable = sortKey !== undefined && onSort !== undefined;

                            return (
                                <th key={i} className={`py-3 px-3 font-semibold text-left whitespace-nowrap ${
                                    i === 1
                                        ? 'sticky left-[120px] z-20 bg-ts-bg-gray max-xl:shadow-[2px_0_4px_-2px_rgb(0_0_0/0.15)]'
                                        : ''
                                }`}>
                                    {isSortable ? (
                                        <button onClick={() => onSort(sortKey)}
                                            aria-label={sortBy === sortKey ? `Сортировать по ${col} (${sortDir === 'desc' ? 'по убыванию' : 'по возрастанию'})` : `Сортировать по ${col}`}
                                            className={`flex items-center gap-1.5 transition-colors ${sortBy === sortKey ? 'text-ts-text-primary' : 'text-ts-text-secondary hover:text-ts-text-primary'}`}>
                                            {sortBy === sortKey ? (
                                                sortDir === 'desc' ? <ArrowDown className="w-4 h-4 shrink-0" /> : <ArrowUp className="w-4 h-4 shrink-0" />
                                            ) : (
                                                <ArrowUpDown className="w-4 h-4 shrink-0" />
                                            )}
                                            <span>{col}</span>
                                        </button>
                                    ) : (
                                        col
                                    )}
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {products.flatMap((product) => {
                        const { isExpanded, visibleOffers, hiddenCount } = getOffersVisibility(product, expanded);

                        const rows = visibleOffers.map((item, i) => (
                            <WarehouseRow
                                key={`${product.id}-${item.id}-${item.warehouse ?? 'now'}`}
                                item={item}
                                itemIdx={i}
                                showProduct={i === 0}
                                rowSpan={i === 0 ? visibleOffers.length : undefined}
                                productId={product.id}
                            />
                        ));

                        if (hiddenCount > 0) {
                            rows.push(
                                <tr key={`${product.id}-expand`}>
                                    <td />
                                    <td />
                                    <td />
                                    <td colSpan={4} className="py-2 px-3">
                                        <button onClick={() => onToggleExpand(product.id)}
                                            aria-expanded={false}
                                            className="flex items-center gap-1.5 text-xs font-medium text-ts-brand-blue hover:text-ts-brand-blue-hover transition-colors">
                                            <ChevronDown className="w-4 h-4" />
                                            <span>Ещё {hiddenCount} {warehousePlural(hiddenCount)}</span>
                                        </button>
                                    </td>
                                </tr>,
                            );
                        }

                        if (isExpanded && product.offers.length > INITIAL_OFFERS) {
                            rows.push(
                                <tr key={`${product.id}-collapse`}>
                                    <td />
                                    <td />
                                    <td />
                                    <td colSpan={4} className="py-2 px-3">
                                        <button onClick={() => onToggleExpand(product.id)}
                                            aria-expanded={true}
                                            className="flex items-center gap-1.5 text-xs font-medium text-ts-text-secondary hover:text-ts-text-primary transition-colors">
                                            <ChevronUp className="w-4 h-4" />
                                            <span>Свернуть</span>
                                        </button>
                                    </td>
                                </tr>,
                            );
                        }

                        return rows;
                    })}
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
                className={`shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-white rounded transition-colors ml-3 w-[118px] ${adding ? 'bg-ts-brand-red' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                {adding ? <Check className="w-3.5 h-3.5 shrink-0" /> : <ShoppingCart className="w-3.5 h-3.5 shrink-0" />}
                <span className="w-[74px] inline-block text-center">{adding ? 'Добавлено' : 'В корзину'}</span>
            </button>
        </div>
    );
}

function ProductMobileCard({ product, expanded, onToggleExpand }: {
    product: Product;
    expanded: Set<string>;
    onToggleExpand: (id: string) => void;
}) {
    const productUrl = appRoutes.productShow.url(product.id);
    const { isExpanded, visibleOffers, hiddenCount } = getOffersVisibility(product, expanded);

    return (
        <div className="bg-white border border-ts-border-input rounded-lg p-4">
            <p className="font-bold text-sm text-ts-text-primary mb-1 flex items-center gap-2 flex-wrap">
                <a href={productUrl} className="hover:text-ts-brand-blue underline underline-offset-2 transition-colors">
                    {product.name}
                </a>
            </p>
            <p className="font-mono text-xs text-ts-brand-blue font-semibold mb-1 flex items-center gap-1">
                <span>{product.article}</span>
                {product.article && <CopyButton text={product.article} />}
            </p>
            {product.supplier && (
                <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold text-xs text-ts-brand-blue">{product.supplier}</span>
                </div>
            )}
            <div>
                {visibleOffers.map((item, i) => (
                    <WarehouseCard key={`${item.id}-${item.warehouse ?? 'now'}-${i}`} item={item} />
                ))}
            </div>
            {hiddenCount > 0 && (
                <button onClick={() => onToggleExpand(product.id)}
                    aria-expanded={isExpanded}
                    className="mt-3 flex items-center gap-1.5 text-xs font-medium text-ts-brand-blue hover:text-ts-brand-blue-hover transition-colors">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    <span>{isExpanded ? 'Свернуть' : `Ещё ${hiddenCount} ${warehousePlural(hiddenCount)}`}</span>
                </button>
            )}
        </div>
    );
}

interface ProductGridProps {
    products: Product[];
    sortBy?: string;
    sortDir?: string;
    onSort?: (field: string) => void;
}

const ProductGrid = memo(({ products, sortBy, sortDir, onSort }: ProductGridProps) => {
    const [expanded, setExpanded] = useState<Set<string>>(new Set());

    const toggleExpand = useCallback((id: string) => {
        setExpanded((prev) => {
            const next = new Set(prev);

            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }

            return next;
        });
    }, []);

    if (!products || products.length === 0) {
        return (
            <div className="text-center py-12">
                <h3 className="mt-2 text-sm font-medium text-ts-text-primary">
                    Товары не найдены
                </h3>
                <p className="mt-1 text-sm text-ts-text-secondary">
                    Попробуйте изменить параметры поиска.
                </p>
            </div>
        );
    }

    return (
        <>
            <ProductsTable products={products} sortBy={sortBy} sortDir={sortDir} onSort={onSort}
                expanded={expanded} onToggleExpand={toggleExpand} />

            <div className="block md:hidden space-y-3">
                {products.map((product) => (
                    <ProductMobileCard key={product.id} product={product}
                        expanded={expanded} onToggleExpand={toggleExpand} />
                ))}
            </div>
        </>
    );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;
