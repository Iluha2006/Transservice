import { Package, Truck, Trash2 } from 'lucide-react';
import { QuantityControl } from '@/components/Cart/QuantityControl';
import { ConfirmDialog } from '@/components/ui/notification';
import { cartApi } from '@/services/cartApi';
import type { CartItem as CartItemType } from '@/types/cart';
import { formatPrice } from '@/utils/format';

interface CartItemProps {
    item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
    const productName = item.product?.name ?? '';
    const productArticle = item.product?.code ?? '';

    return (
        <div className="bg-white rounded-lg shadow-sm border border-ts-border-input hover:shadow-md transition-shadow duration-200 overflow-hidden">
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
                                        <Package className="w-3 h-3 text-ts-brand-blue" />
                                        <span>Артикул: {productArticle}</span>
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Truck className="w-3 h-3 text-ts-brand-blue" />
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

                            <ConfirmDialog
                                title="Удаление товара"
                                message={<>Вы уверены, что хотите удалить товар <strong className="text-ts-text-primary">{productName}</strong>?</>}
                                confirmText="Удалить"
                                cancelText="Отмена"
                                onConfirm={() => cartApi.remove(item.id)}
                                trigger={
                                    <button
                                        className="flex items-center justify-center w-11 h-11 rounded-md transition-all duration-150 hover:bg-ts-brand-red/[0.08] focus:outline-none focus:ring-2 focus:ring-ts-brand-red focus:ring-offset-2 text-ts-brand-red"
                                        title="Удалить товар"
                                        aria-label="Удалить товар"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                }
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
