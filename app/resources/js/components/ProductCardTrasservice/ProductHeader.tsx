import { Package } from 'lucide-react';
import { memo } from 'react';
import type { Product } from '@/types/product';

interface ProductHeaderProps {
    article: Product['article'];
    name: Product['name'];
    supplier: Product['supplier'];
}

const ProductHeader = memo(({ article, name, supplier }: ProductHeaderProps) => {
    return (
        <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-sm text-ts-text-secondary">
                <Package className="w-4 h-4 shrink-0 text-ts-text-secondary" />
                <span>Артикул:</span>
                <span className="font-mono font-semibold text-ts-text-primary">{article }</span>
            </div>

            <h3 className="text-lg font-bold text-ts-text-primary line-clamp-2 min-h-14 leading-snug">
                {name}
            </h3>

            <div className="text-sm text-ts-text-secondary">
                <span>Поставщик:</span>{' '}
                <span className="font-medium">{supplier }</span>
            </div>
        </div>
    );
});

ProductHeader.displayName = 'ProductHeader';
export default ProductHeader;