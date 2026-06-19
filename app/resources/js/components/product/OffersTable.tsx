import {ShoppingCart, SlidersHorizontal} from 'lucide-react';
import {useState} from 'react';
import {useAddToCart} from '@/hooks/useAddToCart';
import type {OfferItem} from '@/types/product';
import {formatPrice, stockLabel} from '@/utils/format';

interface Props {
    offers: OfferItem[];
}

function OfferRow({offer, idx}: { offer: OfferItem; idx: number }) {
    const [qty, setQty] = useState(1);
    const [adding, setAdding] = useState(false);
    const {addToCart} = useAddToCart();

    const handleAddToCart = () => {
        addToCart(offer.id, qty, () => {
            setAdding(true);
            setTimeout(() => setAdding(false), 1500);
        });
    };

    return (
        <tr className={`transition-colors cursor-pointer hover:bg-ts-brand-blue/8 ${idx % 2 === 0 ? 'bg-white' : 'bg-ts-bg-gray'}`}>
            <td className="py-2.5 px-3">
                <span className="font-bold text-xs whitespace-nowrap text-ts-brand-blue">{offer.brand}</span>
            </td>
            <td className="py-2.5 px-3 font-mono text-xs text-ts-brand-blue font-semibold whitespace-nowrap">
                <div className="flex items-center gap-1.5">
                    {offer.is_promo && offer.discount_percent != null && (
                        <span className="text-[9px] font-bold text-white px-1 py-0.5 rounded bg-ts-brand-red-hover">АКЦИЯ &minus;{offer.discount_percent}%</span>
                    )}
                    {offer.article}
                </div>
            </td>
            <td className="py-2.5 px-3 text-xs">
                <div className="space-y-0.5">
                    <div className="text-ts-text-secondary">{offer.warehouse ?? '\u2014'}</div>
                    {offer.warehouse_stocks.length > 1 && (
                        <div className="text-[10px] text-ts-text-secondary space-y-0.5 mt-1">
                            {offer.warehouse_stocks.map((ws) => (
                                <div key={ws.warehouse_name}>
                                    {ws.warehouse_city ?? ws.warehouse_name}: <span className="font-medium">{ws.quantity} шт</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </td>
            <td className="py-2.5 px-3 text-xs text-ts-text-primary max-w-[180px]">
                <span className="line-clamp-2">{offer.name}</span>
            </td>
            <td className="py-2.5 px-3 whitespace-nowrap">
                <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-sm text-ts-text-primary">{formatPrice(offer.price)}</span>
                    {offer.price_type && (
                        <span className="text-[10px] text-ts-text-secondary">{offer.price_type.name}</span>
                    )}
                    {offer.min_quantity != null && offer.min_quantity > 1 && (
                        <span className="text-[10px] text-ts-text-secondary">мин. {offer.min_quantity} шт</span>
                    )}
                </div>
            </td>
            <td className="py-2.5 px-3 text-xs whitespace-nowrap">
                <span
                    className={offer.stock_quantity > 0 ? 'text-green-700 font-medium' : 'text-ts-text-secondary'}>{stockLabel(offer.stock_quantity)}</span>
            </td>
            <td className="py-2.5 px-3">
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
                        className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded whitespace-nowrap leading-none transition-colors ${adding ? 'bg-green-600' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                        <ShoppingCart className="w-3 h-3"/> {adding ? 'Добавлено' : 'В корзину'}
                    </button>
                </div>
            </td>
        </tr>
    );
}

function OfferCard({offer}: { offer: OfferItem }) {
    const [adding, setAdding] = useState(false);
    const {addToCart} = useAddToCart();

    const handleAddToCart = () => {
        addToCart(offer.id, 1, () => {
            setAdding(true);
            setTimeout(() => setAdding(false), 1500);
        });
    };

    return (
        <div className="bg-white border border-ts-border-input rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-ts-brand-blue">{offer.brand}</span>
                    {offer.is_promo && offer.discount_percent != null && (
                        <span className="text-[9px] font-bold text-white px-1.5 py-0.5 rounded bg-ts-brand-red-hover">АКЦИЯ &minus;{offer.discount_percent}%</span>
                    )}
                </div>
            </div>
            <p className="font-mono text-xs text-ts-brand-blue font-semibold mb-1">{offer.article}</p>
            {offer.warehouse && <p className="text-xs text-ts-text-secondary mb-3">{offer.warehouse}</p>}
            <div className="flex items-center justify-between">
                <div>
                    <span className="font-bold text-base text-ts-text-primary">{formatPrice(offer.price)}</span>
                    <span className="text-xs text-green-700 font-medium ml-2">{stockLabel(offer.stock_quantity)}</span>
                </div>
                <button onClick={handleAddToCart}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white rounded transition-colors ${adding ? 'bg-green-600' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}>
                    <ShoppingCart className="w-3.5 h-3.5"/> {adding ? 'Добавлено' : 'В корзину'}
                </button>
            </div>
        </div>
    );
}

interface SidebarContentProps {
    onlyInStock: boolean;
    brands: string[];
    brandsState: Record<string, boolean>;
    offerCounts: Record<string, number>;
    onToggleOnlyInStock: () => void;
    onToggleBrand: (brand: string) => void;
    onReset: () => void;
}

function SidebarContent({
                            onlyInStock,
                            brands,
                            brandsState,
                            offerCounts,
                            onToggleOnlyInStock,
                            onToggleBrand,
                            onReset
                        }: SidebarContentProps) {
    const activeBrands = Object.entries(brandsState).filter(([, v]) => v).map(([k]) => k);
    const hasActiveFilters = onlyInStock || activeBrands.length > 0;

    return (
        <div className="space-y-4">
            <div>
                <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" checked={onlyInStock}
                           onChange={onToggleOnlyInStock}
                           className="w-4 h-4 accent-ts-brand-blue cursor-pointer"/>
                    <span className="text-sm text-ts-text-primary group-hover:text-ts-brand-blue transition-colors font-medium">Только в наличии</span>
                </label>
            </div>

            {brands.length > 0 && (
                <div className="border-t border-ts-border-input pt-4">
                    <p className="text-xs font-semibold text-ts-text-secondary uppercase tracking-wider mb-3">Производитель</p>
                    <div className="space-y-2.5">
                        {brands.map((brand) => (
                            <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" checked={brandsState[brand]}
                                       onChange={() => onToggleBrand(brand)}
                                       className="w-4 h-4 accent-ts-brand-blue cursor-pointer"/>
                                <span
                                    className="text-sm text-ts-text-primary group-hover:text-ts-brand-blue transition-colors">{brand}</span>
                                <span
                                    className="ml-auto text-xs text-ts-text-secondary">{offerCounts[brand] ?? 0}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}

            {hasActiveFilters && (
                <button onClick={onReset}
                        className="w-full py-2 text-sm text-ts-brand-red border border-ts-brand-red rounded-lg hover:bg-ts-brand-red/5 transition-colors font-medium">
                    Сбросить фильтры
                </button>
            )}
        </div>
    );
}

export function OffersTable({offers}: Props) {
    const brands = [...new Set(offers.map((o) => o.brand).filter(Boolean))] as string[];
    const [filters, setFilters] = useState({
        onlyInStock: false,
        brands: Object.fromEntries(brands.map((b) => [b, false])) as Record<string, boolean>,
    });
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [visibleCount, setVisibleCount] = useState(8);

    const activeBrands = Object.entries(filters.brands).filter(([, v]) => v).map(([k]) => k);
    const filtered = offers.filter((o) => {
        if (filters.onlyInStock && o.stock_quantity <= 0) {
            return false;
        }

        if (activeBrands.length > 0 && !activeBrands.includes(o.brand)) {
            return false;
        }

        return true;
    });
    const visible = filtered.slice(0, visibleCount);

    const offerCounts = Object.fromEntries(brands.map((b) => [b, offers.filter((o) => o.brand === b).length]));

    const toggleBrand = (b: string) => setFilters((f) => ({...f, brands: {...f.brands, [b]: !f.brands[b]}}));

    const resetFilters = () => setFilters({
        onlyInStock: false,
        brands: Object.fromEntries(brands.map((b) => [b, false])),
    });

    if (offers.length === 0) {
        return null;
    }

    return (
        <section id="offers" className="mb-10">
            <h2 className="text-xl font-semibold text-ts-text-primary mb-4">
                Все предложения и аналоги
                <span className="ml-2 text-base font-normal text-ts-text-secondary">({filtered.length})</span>
            </h2>

            <div className="xl:hidden mb-3">
                <button onClick={() => setDrawerOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-ts-text-primary rounded-lg bg-ts-bg-gray">
                    <SlidersHorizontal className="w-4 h-4"/>
                    Фильтры
                    {activeBrands.length > 0 && (
                        <span
                            className="w-5 h-5 flex items-center justify-center text-xs text-white font-bold rounded-full bg-ts-brand-red">{activeBrands.length}</span>
                    )}
                </button>
            </div>

            <div className="flex gap-6 items-start">
                <aside
                    className="hidden xl:block w-56 shrink-0 bg-white rounded-lg border border-ts-border-input p-4 sticky top-4">
                    <h3 className="text-sm font-semibold text-ts-text-primary mb-4">Фильтры</h3>
                    <SidebarContent
                        onlyInStock={filters.onlyInStock}
                        brands={brands}
                        brandsState={filters.brands}
                        offerCounts={offerCounts}
                        onToggleOnlyInStock={() => setFilters((f) => ({...f, onlyInStock: !f.onlyInStock}))}
                        onToggleBrand={toggleBrand}
                        onReset={resetFilters}
                    />
                </aside>

                <div className="flex-1 min-w-0">
                    <div className="overflow-x-auto rounded-lg border border-ts-border-input md:block hidden">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                            <tr className="bg-ts-brand-blue text-white">
                                {['Производитель', 'Артикул', 'Склад', 'Наименование', 'Цена', 'Наличие', ''].map((col, i) => (
                                    <th key={i}
                                        className="py-3 px-3 text-xs font-semibold text-left whitespace-nowrap">{col}</th>
                                ))}
                            </tr>
                            </thead>
                            <tbody>
                            {visible.map((offer, idx) => (
                                <OfferRow key={offer.id} offer={offer} idx={idx}/>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="md:hidden space-y-3">
                        {visible.map((offer) => (
                            <OfferCard key={offer.id} offer={offer}/>
                        ))}
                    </div>

                    {visibleCount < filtered.length && (
                        <button onClick={() => setVisibleCount((c) => c + 8)}
                                className="mt-4 w-full py-2.5 text-sm font-medium text-ts-text-primary border border-ts-border-input rounded-lg hover:bg-ts-bg-gray transition-colors">
                            Загрузить ещё ({filtered.length - visibleCount})
                        </button>
                    )}
                </div>
            </div>

            {drawerOpen && (
                <div className="fixed inset-0 z-drawer xl:hidden">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)}/>
                    <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-ts-xl flex flex-col">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-ts-border-input">
                            <span className="font-semibold text-ts-text-primary">Фильтры</span>
                            <button onClick={() => setDrawerOpen(false)}
                                    className="text-ts-text-secondary hover:text-ts-text-primary">&#10005;</button>
                        </div>
                        <div className="flex-1 overflow-y-auto px-5 py-4"><SidebarContent
                            onlyInStock={filters.onlyInStock}
                            brands={brands}
                            brandsState={filters.brands}
                            offerCounts={offerCounts}
                            onToggleOnlyInStock={() => setFilters((f) => ({...f, onlyInStock: !f.onlyInStock}))}
                            onToggleBrand={toggleBrand}
                            onReset={resetFilters}
                        /></div>
                        <div className="px-5 py-4 border-t border-ts-border-input">
                            <button onClick={() => setDrawerOpen(false)}
                                    className="w-full py-3 text-sm font-bold text-white rounded-lg bg-ts-brand-red hover:bg-ts-brand-red-hover">
                                Применить фильтры
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
