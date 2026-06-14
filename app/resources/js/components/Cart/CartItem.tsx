import { Package, Truck, Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '../../types/cart';
import { formatPrice } from '../../utils/format';
import { QuantityControl } from './QuantityControl';
import { cartApi } from '@/services/cartApi';

interface CartItemProps {
    item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
    const productName = item.product?.name ?? '';
    const productArticle = item.product?.code ?? '';

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 overflow-hidden">
            <div className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row gap-4">

                    <div className="flex-1">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <h3 className="font-semibold text-ts-text-primary text-base sm:text-lg mb-1">
                                    {productName}
                                </h3>

                                <div className="flex flex-wrap gap-3 text-xs text-ts-text-secondary mb-2">
                                    <span className="flex items-center gap-1">
                                        <Package className="w-3 h-3" style={{ color: '#1A4F7E' }} />
                                        <span>Артикул: {productArticle}</span>
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Truck className="w-3 h-3" style={{ color: '#1A4F7E' }} />
                                        <span>Доставка: 1 дн.</span>
                                    </span>
                                </div>

                                <div className="text-sm font-medium text-ts-text-primary">
                                    {formatPrice(item.price_amount)} / шт.
                                </div>
                            </div>

                            <div className="sm:hidden text-right">
                                <div className="font-semibold text-base text-ts-brand-blue">
                                    {formatPrice(item.price_amount * item.quantity)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-row sm:flex-col items-center justify-between gap-3 min-w-40">
                        <QuantityControl
                            id={item.id}
                            quantity={item.quantity}
                            stock={item.stock}
                        />

                        <div className="flex items-center gap-3">

                            <div className="hidden sm:block font-semibold text-lg text-ts-brand-blue min-w-25 text-right">
                                {formatPrice(item.price_amount * item.quantity)}
                            </div>

                            <button
                                onClick={() => cartApi.remove(item.id)}
                                className="flex items-center justify-center w-9 h-9 rounded-md transition-all duration-150 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-[#E31E24] focus:ring-offset-2"
                                style={{ color: '#E31E24' }}
                                title="Удалить товар"
                                aria-label="Удалить товар"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
