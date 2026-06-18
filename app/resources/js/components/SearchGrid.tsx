import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import GridMobileCard from '@/components/product/GridMobileCard';
import GridRow from '@/components/product/GridRow';
import type { GridItemData } from '@/components/product/types';

interface SortField {
    key: string;
    label: string;
}

interface SearchProduct {
    id: string;
    name: string;
    code: string | null;
    barcode: string | null;
    brand: string | null;
    min_price: number | null;
    in_stock: boolean;
    stock_quantity: number;
    offer_id: string | null;
}

interface SearchGridProps {
    items: SearchProduct[];
    sortFields?: readonly SortField[];
    sortBy?: string | null;
    sortDir?: string | null;
    onSort?: (field: string) => void;
}

function toGridItem(item: SearchProduct): GridItemData {
    return {
        id: item.id,
        name: item.name,
        article: item.code,
        supplier: item.brand,
        price: item.min_price,
        stock: item.in_stock ? item.stock_quantity : 0,
        offer_id: item.offer_id ?? undefined,
    };
}

function SortIcon({ field, sortBy, sortDir }: { field: string; sortBy?: string | null; sortDir?: string | null }) {
    if (sortBy === field) {
        return sortDir === 'desc'
            ? <ArrowDown className="w-4 h-4" />
            : <ArrowUp className="w-4 h-4" />;
    }

    return <ArrowUpDown className="w-4 h-4 text-ts-text-secondary" />;
}

function SortClass({ field, sortBy }: { field: string; sortBy?: string | null }) {
    if (sortBy === field) {
        return 'text-ts-brand-blue font-semibold';
    }

    return 'text-ts-text-secondary hover:text-ts-text-primary';
}

export function SearchGrid({ items, sortFields, sortBy, sortDir, onSort }: SearchGridProps) {
    if (!items || items.length === 0) {
        return null;
    }

    return (
        <>
            <div className="hidden lg:block rounded-lg border border-ts-border-input overflow-x-auto">
                <table className="w-full min-w-[800px]">
                    <colgroup>
                        <col className="w-[140px]" />
                        <col />
                        <col />
                        <col className="w-[110px]" />
                        <col className="w-[70px]" />
                        <col className="w-[130px]" />
                    </colgroup>
                    <thead>
                        <tr className="bg-ts-bg-gray text-sm">
                            {sortFields && onSort
                                ? sortFields.map(({ key, label }) => (
                                    <th key={key} className="px-4 py-3 text-left font-medium">
                                        <button
                                            onClick={() => onSort(key)}
                                            className={`flex items-center gap-1.5 transition-colors ${SortClass({ field: key, sortBy })}`}
                                        >
                                            <SortIcon field={key} sortBy={sortBy} sortDir={sortDir} />
                                            <span>{label}</span>
                                        </button>
                                    </th>
                                  ))
                                : ['Производитель', 'Номер', 'Наименование', 'Цена', 'Наличие', ''].map((label, i) => (
                                    <th key={i} className="px-4 py-3 text-left font-medium text-ts-text-primary">
                                        {label}
                                    </th>
                                  ))}
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, index) => (
                            <GridRow key={item.id} item={toGridItem(item)} isEven={index % 2 === 0} />
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="block lg:hidden space-y-3">
                {items.map((item) => (
                    <GridMobileCard key={item.id} item={toGridItem(item)} />
                ))}
            </div>
        </>
    );
}
