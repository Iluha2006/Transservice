import { memo  } from 'react';
import type {ReactNode} from 'react';
import GridMobileCard from '@/components/product/GridMobileCard';
import GridRow from '@/components/product/GridRow';
import type { GridItemData } from '@/components/product/types';
import type { ProductFilters } from '@/types/filters';
import type { Product } from '@/types/product';

interface SortField {
    key: string;
    label: string;
}

interface ProductGridProps {
    products: Product[];
    sortFields?: readonly SortField[];
    currentFilters?: ProductFilters;
    onSort?: (field: string) => void;
    renderSortIcon?: (field: string) => ReactNode;
    renderSortClass?: (field: string) => string;
}

function toGridItem(product: Product): GridItemData {
    return {
        id: product.id,
        name: product.name,
        article: product.article,
        supplier: product.supplier,
        price: product.price,
        stock: product.stock,
        offer_id: product.offer_id,
    };
}

const ProductGrid = memo(({ products, sortFields, onSort, renderSortIcon, renderSortClass }: ProductGridProps) => {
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
            <div className="hidden lg:block rounded-lg border border-ts-border-input overflow-x-auto">
                <table className="w-full min-w-[800px]">
                    <colgroup>
                        <col className="w-[140px]" />
                        <col />
                        <col />
                        <col className="w-[110px]" />
                        <col className="w-[70px]" />
                        <col className="w-[150px]" />
                    </colgroup>
                    {sortFields && onSort && renderSortIcon && renderSortClass && (
                        <thead>
                            <tr className="bg-ts-bg-gray text-sm">
                                {sortFields.map(({ key, label }) => (
                                    <th key={key} className="px-4 py-3 text-left font-medium">
                                        <button
                                            onClick={() => onSort(key)}
                                            className={`flex items-center gap-1.5 transition-colors ${renderSortClass(key)}`}
                                        >
                                            {renderSortIcon(key)}
                                            <span>{label}</span>
                                        </button>
                                    </th>
                                ))}
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                    )}
                    <tbody>
                        {products.map((product, index) => (
                            <GridRow key={product.id} item={toGridItem(product)} isEven={index % 2 === 0} />
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="block lg:hidden space-y-3">
                {products.map((product) => (
                    <GridMobileCard key={product.id} item={toGridItem(product)} />
                ))}
            </div>
        </>
    );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;
