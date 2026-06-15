import { ShoppingCart, Check } from 'lucide-react';
import { memo } from 'react';
import { formatPrice } from '@/utils/format';

interface ProductFooterProps {
    price: number;
    stock: number;
    isAdding: boolean;
    onAddToCart: () => void;
}

const ProductFooter = memo(({ price, stock, isAdding, onAddToCart }: ProductFooterProps) => {
    return (
        <div className="mt-auto pt-3 border-t border-ts-border-input">
            <div className="flex items-end justify-between mb-3">
                <div>
                    <div className="text-2xl font-bold text-ts-text-primary">
                        { formatPrice(price, "RUB")}
                    </div>
                </div>
                <div className="text-xs text-ts-text-secondary text-right">
                    На складе: <span className="font-semibold text-ts-text-primary">{stock}</span>
                </div>
            </div>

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
        </div>
    );
});

ProductFooter.displayName = 'ProductFooter';
export default ProductFooter;
