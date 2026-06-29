import { Link } from '@inertiajs/react';
import { ShoppingCart, Check } from 'lucide-react';
import { useState, memo, useCallback } from 'react';
import type { GridItemData } from '@/components/product/types';
import { useAddToCart } from '@/hooks/useAddToCart';
import { appRoutes } from '@/lib/app-routes';
import { formatPrice } from '@/utils/format';

interface GridRowProps {
    item: GridItemData;
    isEven?: boolean;
    disableCart?: boolean;
}

const GridRow = memo(({ item, isEven, disableCart }: GridRowProps) => {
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

    const bgClass = isEven ? 'bg-white' : 'bg-ts-bg-gray';

    return (
        <tr className={`${bgClass} text-sm transition-colors hover:bg-[rgba(26,79,126,0.08)] border-t border-ts-border-input`}>
            <td className="px-4 py-3 w-[140px]">
                <span className="font-medium text-ts-text-primary">{item.supplier ?? '—'}</span>
            </td>
            <td className="px-4 py-3">
                {item.article ? (
                    <Link href={appRoutes.search.url({ query: { q: item.article } })} className="font-mono text-xs font-medium text-ts-text-primary hover:text-ts-brand-blue underline underline-offset-2 decoration-1 transition-colors">
                        {item.article}
                    </Link>
                ) : (
                    <span className="font-mono text-xs text-ts-text-secondary">—</span>
                )}
            </td>
            <td className="px-4 py-3">
                <Link href={appRoutes.productShow.url(item.id)} className="font-semibold text-ts-text-primary line-clamp-1 hover:text-ts-brand-blue underline underline-offset-2 decoration-1 transition-colors" title={item.name}>
                    {item.name}
                </Link>
            </td>
            <td className="px-4 py-3 text-right w-[110px]">
                <span className="font-semibold text-ts-text-primary whitespace-nowrap">
                    {formatPrice(item.price, 'RUB')}
                </span>
            </td>
            <td className="px-4 py-3 text-center w-[70px]">
                <span className={`text-sm font-medium ${(item.stock ?? 0) > 0 ? 'text-green-600' : 'text-ts-color-brand-red'}`}>
                    {item.stock > 0 ? `${item.stock} шт.` : 'Нет'}
                </span>
            </td>
            <td className="px-4 py-3 w-[150px]">
                <button
                    onClick={handleAddToCart}
                    disabled={isAdding || disableCart || !item.offer_id}
                    className={`w-full flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-md transition-all whitespace-nowrap disabled:cursor-not-allowed text-white ${isAdding ? 'bg-green-500' : disableCart || !item.offer_id ? 'opacity-50 bg-ts-brand-blue' : 'bg-ts-brand-blue hover:bg-ts-brand-blue-hover'}`}
                >
                    {isAdding ? (
                        <>
                            <Check className="w-4 h-4 shrink-0" />
                            <span className="w-24 inline-block text-center">Добавлено</span>
                        </>
                    ) : (
                        <>
                            <ShoppingCart className="w-4 h-4 shrink-0" />
                            <span className="w-24 inline-block text-center">В корзину</span>
                        </>
                    )}
                </button>
            </td>
        </tr>
    );
});

GridRow.displayName = 'GridRow';

export default GridRow;
