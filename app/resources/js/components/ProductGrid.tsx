import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import { memo, useCallback, useState } from 'react';
import { columnSortKeys, CopyButton, getOffersVisibility, INITIAL_OFFERS, WarehouseCard, WarehouseRow } from '@/components/product/OfferTableShared';
import { appRoutes } from '@/lib/app-routes';
import type { Product } from '@/types/product';
import { warehousePlural } from '@/utils/format';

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
                                <th key={i} scope="col" className={`py-3 px-3 font-semibold text-left whitespace-nowrap ${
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
