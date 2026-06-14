import { ShoppingCart, Check } from 'lucide-react';
import { memo } from 'react';
import { formatPrice } from '../../utils/Cart/PriceFormatter';

interface ProductFooterProps {
    price: number;
    currency: string;
    stock: number;
    isAdding: boolean;
    onAddToCart: () => void;
}

const ProductFooter = memo(({ price, stock, isAdding, onAddToCart }: ProductFooterProps) => {


    return (
        <div className="mt-auto pt-3 border-t border-gray-200">
            <div className="flex items-end justify-between mb-3">
                <div>
                    <div className="text-2xl font-bold text-gray-900">
                        { formatPrice(price, "RUB")} 
                    </div>
                </div>
                <div className="text-xs text-gray-500 text-right">
                    На складе: <span className="font-semibold text-gray-700">{stock}</span>
                </div>
            </div>

            <button
                onClick={onAddToCart}
                disabled={isAdding}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed ${isAdding ? 'scale-105' : ''
                    }`}
                style={{
                    backgroundColor: isAdding ? 'rgb(34, 197, 94)' : 'rgb(26, 79, 126)',
                    color: 'white',
                }}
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