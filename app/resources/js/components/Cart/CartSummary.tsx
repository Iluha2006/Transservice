import { ShoppingCart } from 'lucide-react';
import { formatPrice } from '../../utils/Cart/PriceFormatter';

interface CartSummaryProps {
    totalItems: number;
    totalPrice: number;
    deliveryPrice: number;
    finalPrice: number;
    onCheckout?: () => void;
}

export function CartSummary({ 
    totalItems, 
    totalPrice, 
    finalPrice, 
    onCheckout 
}: CartSummaryProps) {
    return (
        <div className="lg:sticky lg:top-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden w-full lg:w-[320px] xl:w-[360px]">
                <div className="p-4 sm:p-5 md:p-6">
                 
                    <h2 className="text-lg sm:text-xl font-semibold text-ts-text-primary mb-4 flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 shrink-0" style={{ color: '#1A4F7E' }} />
                        <span>Итого</span>
                    </h2>

                 
                    <div className="space-y-3 mb-4">
                        <div className="flex justify-between text-ts-text-secondary">
                            <span className="text-sm">Товары ({totalItems} шт.)</span>
                            <span className="font-medium text-ts-text-primary text-sm">
                                {formatPrice(totalPrice)}
                            </span>
                        </div>
                     
                    
                    </div>

                  
                    <div className="border-t border-gray-200 pt-4 mb-6">
                        <div className="flex justify-between items-baseline">
                            <span className="text-base sm:text-lg font-semibold text-ts-text-primary">
                                К оплате
                            </span>
                            <span 
                                className="text-xl sm:text-2xl font-semibold"
                                style={{ color: '#1A4F7E' }}
                            >
                                {formatPrice(finalPrice, 'RUB')}
                            </span>
                        </div>
                    </div>

                    <button
                        onClick={onCheckout}
                        className="w-full py-2.5 sm:py-3 px-4 text-white font-medium rounded-md transition-all duration-150 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1A4F7E] disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{ backgroundColor: '#1A4F7E' }}
                    >
                        Оформить заказ
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartSummary;