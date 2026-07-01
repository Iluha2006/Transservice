import { ShoppingCart, Check, PhoneCall } from 'lucide-react';
import { memo } from 'react';
import { useProductRequest } from '@/hooks/useProductRequest';
import { formatPrice } from '@/utils/format';

interface ProductFooterProps {
    price: number;
    stock: number;
    isAdding: boolean;
    onAddToCart: () => void;
    productName?: string;
    productArticle?: string;
    unitShortName?: string | null;
}

const ProductFooter = memo(({ price, stock, isAdding, onAddToCart, productName, productArticle, unitShortName }: ProductFooterProps) => {
    const productRequest = useProductRequest();

    const hasStock = stock > 0;

    return (
        <div className="mt-auto pt-3 border-t border-ts-border-input">
            <div className="flex items-end justify-between mb-3">
                <div>
                    <div className="text-2xl font-bold text-ts-text-primary">
                        { formatPrice(price, "RUB")}
                    </div>
                </div>
                <div className="text-xs text-ts-text-secondary text-right">
                    На складе: <span className={`font-semibold ${hasStock ? 'text-ts-text-primary' : 'text-ts-brand-red'}`}>{hasStock ? stock : 'Нет'}</span>
                </div>
            </div>

            {hasStock ? (
                <button
                    onClick={onAddToCart}
                    disabled={isAdding}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed text-white ${isAdding ? 'scale-105 bg-green-500' : 'bg-ts-brand-blue'}`}
                >
                    {isAdding ? (
                        <>
                            <Check className="w-5 h-5 animate-bounce" />
                            <span>Добавлено!</span>
                        </>
                    ) : (
                        <>
                            <ShoppingCart className="w-5 h-5" />
                            <span>Добавить в корзину</span>
                        </>
                    )}
                </button>
            ) : (
                <button
                    onClick={() => productRequest.open({
                        productName,
                        productArticle,
                        unitShortName,
                    })}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white rounded-lg transition-all bg-ts-brand-blue hover:bg-ts-brand-blue-hover"
                >
                    <PhoneCall className="w-5 h-5" />
                    <span>Отправить запрос</span>
                </button>
            )}
        </div>
    );
});

ProductFooter.displayName = 'ProductFooter';
export default ProductFooter;
