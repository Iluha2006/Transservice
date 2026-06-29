import { Link } from '@inertiajs/react';
import { ShoppingCart, Check } from 'lucide-react';
import { useState, memo, useCallback } from 'react';
import type { GridItemData } from '@/components/product/types';
import { useAddToCart } from '@/hooks/useAddToCart';
import { appRoutes } from '@/lib/app-routes';
import { formatPrice } from '@/utils/format';

interface GridMobileCardProps {
    item: GridItemData;
    disableCart?: boolean;
}

const GridMobileCard = memo(({ item, disableCart }: GridMobileCardProps) => {
    const [isAdding, setIsAdding] = useState(false);
    const { addToCart } = useAddToCart();

    const handleAddToCart = useCallback(() => {
        if (isAdding || disableCart || !item.offer_id) {
            return;
        }

        addToCart(item.offer_id, 1, () => {
            setIsAdding(true);
            setTimeout(() => setIsAdding(false), 1500);
        });
    }, [isAdding, addToCart, item.offer_id, disableCart]);

    return (
        <div className="bg-white rounded-lg border border-ts-border-input p-4">
            <Link href={appRoutes.productShow.url(item.id)} className="text-sm text-ts-text-primary line-clamp-2 mb-2 font-semibold hover:text-ts-brand-blue underline underline-offset-2 decoration-1 transition-colors block">
                {item.name}
            </Link>
            <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-ts-text-secondary">Арт.</span>
                {item.article ? (
                    <Link href={appRoutes.search.url({ query: { q: item.article } })} className="font-mono text-xs font-medium text-ts-text-primary hover:text-ts-brand-blue underline underline-offset-2 decoration-1 transition-colors">
                        {item.article}
                    </Link>
                ) : (
                    <span className="font-mono text-xs text-ts-text-secondary">—</span>
                )}
            </div>
            <div className="flex items-start justify-between gap-2 mb-3">
                <span className="text-sm font-medium text-ts-text-primary">{item.supplier ?? '—'}</span>
                <span className="font-semibold text-ts-text-primary whitespace-nowrap shrink-0">
                    {formatPrice(item.price, 'RUB')}
                </span>
            </div>
            <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-medium ${(item.stock ?? 0) > 0 ? 'text-green-600' : 'text-ts-color-brand-red'}`}>
                    {item.stock > 0 ? `${item.stock} шт.` : 'Нет'}
                </span>
                <button
                    onClick={handleAddToCart}
                    disabled={isAdding || disableCart || !item.offer_id}
                    className={`flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-md transition-all whitespace-nowrap disabled:cursor-not-allowed text-white ${isAdding ? 'bg-green-500' : disableCart || !item.offer_id ? 'opacity-50 bg-ts-brand-blue' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}
                >
                    {isAdding ? (
                        <>
                            <Check className="w-4 h-4" />
                            <span>Добавлено</span>
                        </>
                    ) : (
                        <>
                            <ShoppingCart className="w-4 h-4" />
                            <span>В корзину</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
});

GridMobileCard.displayName = 'GridMobileCard';

export default GridMobileCard;
