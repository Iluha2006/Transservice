import {Check, Package, ShoppingCart, PhoneCall} from 'lucide-react';
import {useMemo, useState} from 'react';
import {CopyButton} from '@/components/product/OfferTableShared';
import {useAddToCart} from '@/hooks/useAddToCart';
import {useProductRequest} from '@/hooks/useProductRequest';
import type {OfferItem} from '@/types/product';
import {DEFAULT_UNIT, formatPrice, stockLabel} from '@/utils/format';

interface Props {
    offers: OfferItem[];
}

interface ProductGroup {
    brand: string;
    article: string;
    name: string;
    items: OfferItem[];
}

function useProductGroups(offers: OfferItem[]): ProductGroup[] {
    return useMemo(() => {
        const groups = new Map<string, ProductGroup>();

        for (const offer of offers) {
            const key = `${offer.brand}::${offer.article}::${offer.name}`;

            if (!groups.has(key)) {
                groups.set(key, {
                    brand: offer.brand,
                    article: offer.article,
                    name: offer.name,
                    items: [],
                });
            }

            groups.get(key)!.items.push(offer);
        }

        return [...groups.values()];
    }, [offers]);
}

function WarehouseRow({item, itemIdx, showProduct, rowSpan}: {
    item: OfferItem;
    itemIdx: number;
    showProduct: boolean;
    rowSpan?: number;
}) {
    const [qty, setQty] = useState(1);
    const [adding, setAdding] = useState(false);
    const {addToCart} = useAddToCart();
    const productRequest = useProductRequest();

    const handleAddToCart = () => {
        addToCart(item.id, qty, () => {
            setAdding(true);
            setTimeout(() => setAdding(false), 1500);
        }, item.warehouse_id);
    };

    const hasStock = item.stock_quantity > 0;

    const bgClass = itemIdx % 2 === 0 ? 'bg-white' : 'bg-ts-bg-gray';

    return (
        <tr className={bgClass}>
            {showProduct && (
                <>
                    <td rowSpan={rowSpan} className="align-top py-2.5 px-3">
                        <span className="font-bold text-xs whitespace-nowrap text-ts-brand-blue">{item.brand}</span>
                    </td>
                    <td rowSpan={rowSpan} className="align-top py-2.5 px-3 font-mono text-xs text-ts-brand-blue font-semibold whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                            <span className="flex items-center gap-1">
                                {item.article}
                                <CopyButton text={item.article}/>
                            </span>
                        </div>
                    </td>
                    <td rowSpan={rowSpan} className="align-top py-2.5 px-3 text-xs text-ts-text-primary max-w-[320px]">
                        <div className="flex items-center gap-1.5">
                            {item.is_promo && item.discount_percent != null && (
                                <span className="text-[9px] font-bold text-white px-1 py-0.5 rounded bg-ts-brand-red-hover shrink-0">АКЦИЯ &minus;{item.discount_percent}%</span>
                            )}
                            <span className="line-clamp-2">{item.name}</span>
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
                <span
                    className={hasStock ? 'text-ts-brand-blue font-medium' : 'text-ts-text-secondary'}>{stockLabel(item.stock_quantity, item.unit_short_name)}</span>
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
                                {adding ? <Check className="w-3 h-3 shrink-0"/> : <ShoppingCart className="w-3 h-3 shrink-0"/>}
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

function WarehouseCard({item}: { item: OfferItem }) {
    const [adding, setAdding] = useState(false);
    const {addToCart} = useAddToCart();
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
                <span
                    className={`text-sm ${hasStock ? 'text-ts-brand-blue font-semibold' : 'text-ts-text-secondary'}`}>
                    {stockLabel(item.stock_quantity, item.unit_short_name)}
                </span>
            </div>
            {hasStock ? (
                <button onClick={handleAddToCart}
                        className={`shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-white rounded transition-colors ml-3 w-[118px] ${adding ? 'bg-ts-brand-red' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                    {adding ? <Check className="w-3.5 h-3.5 shrink-0"/> : <ShoppingCart className="w-3.5 h-3.5 shrink-0"/>}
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

function ProductGroupCard({group}: { group: ProductGroup }) {
    const discountPercent = group.items.reduce<number | null>((best, i) => {
        if (i.is_promo && i.discount_percent != null) {
            return best === null ? i.discount_percent : Math.max(best, i.discount_percent);
        }

        return best;
    }, null);

    return (
        <div className="bg-white border border-ts-border-input rounded-lg p-4">
            <p className="font-semibold text-sm text-ts-text-primary mb-1 flex items-center gap-2 flex-wrap">
                {group.name}
                {discountPercent != null && (
                    <span
                        className="text-[9px] font-bold text-white px-1.5 py-0.5 rounded bg-ts-brand-red-hover shrink-0">АКЦИЯ &minus;{discountPercent}%</span>
                )}
            </p>
            <p className="font-mono text-xs text-ts-brand-blue font-semibold mb-1 flex items-center gap-1">
                {group.article}
                <CopyButton text={group.article}/>
            </p>
            <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-xs text-ts-brand-blue">{group.brand}</span>
            </div>
            <div>
                {group.items.map((item, i) => (
                    <WarehouseCard key={`${item.id}-${item.warehouse ?? 'now'}-${i}`} item={item}/>
                ))}
            </div>
        </div>
    );
}

export function OffersTable({offers}: Props) {
    const groups = useProductGroups(offers);
    const brands = useMemo(() => [...new Set(groups.map((g) => g.brand).filter(Boolean))] as string[], [groups]);
    const [filters, setFilters] = useState({
        onlyInStock: false,
        brands: Object.fromEntries(brands.map((b) => [b, false])) as Record<string, boolean>,
    });
    const [visibleCount, setVisibleCount] = useState(10);

    const activeBrands = Object.entries(filters.brands).filter(([, v]) => v).map(([k]) => k);

    const filtered = useMemo(() => {
        return groups
            .filter((g) => !activeBrands.length || activeBrands.includes(g.brand))
            .map((g) => !filters.onlyInStock ? g : {...g, items: g.items.filter((i) => i.stock_quantity > 0)})
            .filter((g) => g.items.length > 0);
    }, [groups, filters, activeBrands]);

    const visibleGroups = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

    const totalItems = useMemo(() => filtered.flatMap((g) => g.items).length, [filtered]);
    const visibleItemsCount = useMemo(() => visibleGroups.flatMap((g) => g.items).length, [visibleGroups]);

    const offerCounts = useMemo(() => {
        const counts: Record<string, number> = {};

        for (const g of groups) {
            counts[g.brand] = (counts[g.brand] ?? 0) + g.items.length;
        }

        return counts;
    }, [groups]);

    const toggleBrand = (b: string) => setFilters((f) => ({...f, brands: {...f.brands, [b]: !f.brands[b]}}));

    const resetFilters = () => setFilters({
        onlyInStock: false,
        brands: Object.fromEntries(brands.map((b) => [b, false])),
    });

    const hasActiveFilters = filters.onlyInStock || activeBrands.length > 0;
    const remainingItems = totalItems - visibleItemsCount;

    if (offers.length === 0) {
        return (
            <section id="offers" className="mb-10">
                <h2 className="text-xl font-semibold text-ts-text-primary mb-4">Все предложения и аналоги</h2>
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Package className="w-16 h-16 text-ts-text-secondary mb-4" />
                    <p className="text-ts-text-primary font-medium mb-2">Нет предложений</p>
                    <p className="text-ts-text-secondary text-sm mb-6">Попробуйте изменить параметры поиска</p>
                    {hasActiveFilters && (
                        <button
                            onClick={resetFilters}
                            className="px-4 py-2 bg-ts-bg-gray text-ts-text-primary rounded-md hover:bg-gray-200 transition-colors text-sm"
                        >
                            Сбросить фильтры
                        </button>
                    )}
                </div>
            </section>
        );
    }

    return (
        <section id="offers" className="mb-10">
            <h2 className="text-xl font-semibold text-ts-text-primary mb-4">
                Все предложения и аналоги
                <span className="ml-2 text-base font-normal text-ts-text-secondary">({totalItems})</span>
            </h2>

            <div className="flex flex-wrap items-center gap-2 mb-4 px-4 py-3 bg-ts-bg-gray rounded-lg">
                <button onClick={() => setFilters((f) => ({...f, onlyInStock: !f.onlyInStock}))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-colors whitespace-nowrap ${
                            filters.onlyInStock
                                ? 'bg-ts-brand-blue text-white border-ts-brand-blue shadow-sm'
                                : 'bg-white text-ts-text-primary border-ts-border-input hover:border-ts-brand-blue'
                        }`}>
                    {filters.onlyInStock && <Check className="w-3 h-3"/>}
                    Только в наличии
                </button>

                {brands.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                        {brands.map((brand) => (
                            <button key={brand}
                                    onClick={() => toggleBrand(brand)}
                                    className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors whitespace-nowrap ${
                                        filters.brands[brand]
                                            ? 'bg-ts-brand-blue text-white border-ts-brand-blue shadow-sm'
                                            : 'bg-white text-ts-text-primary border-ts-border-input hover:border-ts-brand-blue hover:text-ts-brand-blue'
                                    }`}>
                                {brand}
                                <span className={`ml-1.5 ${filters.brands[brand] ? 'text-white/60' : 'text-ts-text-secondary'}`}>{offerCounts[brand]}</span>
                            </button>
                        ))}
                    </div>
                )}

                {hasActiveFilters && (
                    <button onClick={resetFilters}
                            className="px-3 py-1.5 text-xs font-medium rounded-full border border-ts-brand-red text-ts-brand-red hover:bg-ts-brand-red hover:text-white transition-colors whitespace-nowrap">
                        Сбросить
                    </button>
                )}
            </div>

            <div className="overflow-x-auto rounded-lg border border-ts-border-input md:block hidden">
                <table className="w-full text-sm border-collapse">
                    <thead>
                    <tr className="bg-ts-brand-blue text-white">
                        {['Производитель', 'Артикул', 'Наименование', 'Склад', 'Цена', 'Наличие', ''].map((col, i) => (
                            <th key={i} scope="col"
                                className="py-3 px-3 text-xs font-semibold text-left whitespace-nowrap">{col}</th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {visibleGroups.flatMap((group) =>
                        group.items.map((item, i) => (
                            <WarehouseRow
                                key={`${item.id}-${item.warehouse ?? 'now'}-${i}`}
                                item={item}
                                itemIdx={i}
                                showProduct={i === 0}
                                rowSpan={i === 0 ? group.items.length : undefined}
                            />
                        ))
                    )}
                    </tbody>
                </table>
            </div>

            <div className="md:hidden space-y-3">
                {visibleGroups.map((group) => (
                    <ProductGroupCard key={`${group.brand}::${group.article}`} group={group}/>
                ))}
            </div>

            {remainingItems > 0 && (
                <button onClick={() => setVisibleCount((c) => c + 5)}
                        className="mt-4 w-full py-2.5 text-sm font-medium text-ts-text-primary border border-ts-border-input rounded-md hover:bg-ts-bg-gray transition-colors">
                    Загрузить ещё ({remainingItems})
                </button>
            )}
        </section>
    );
}
