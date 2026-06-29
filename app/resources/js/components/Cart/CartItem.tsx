import { Link } from '@inertiajs/react';
import { Check, Copy, Package, Building2, Trash2 } from 'lucide-react';
import { memo, useState } from 'react';
import { QuantityControl } from '@/components/Cart/QuantityControl';
import { ConfirmDialog } from '@/components/ui/notification';
import { appRoutes } from '@/lib/app-routes';
import { cartApi } from '@/services/cartApi';
import type { CartItem as CartItemType } from '@/types/cart';
import { formatPrice } from '@/utils/format';

interface CartItemProps {
    item: CartItemType;
}

const CartItemComponent = ({ item }: CartItemProps) => {
    const [copied, setCopied] = useState(false);
    const productName = item.product?.name ?? '';
    const productArticle = item.product?.code ?? '';
    const productId = item.product?.id;

    const handleCopyArticle = () => {
        if (!productArticle) {
            return;
        }

        navigator.clipboard.writeText(productArticle).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-ts-border-input hover:shadow-md transition-shadow duration-200 overflow-hidden">
            <div className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row gap-4">

                    <div className="flex-1">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                {productId ? (
                                    <Link href={appRoutes.productShow.url(productId)}
                                          className="font-semibold text-ts-text-primary text-base sm:text-lg mb-3 hover:text-ts-brand-blue underline underline-offset-2 decoration-1 transition-colors line-clamp-2 block">
                                        {productName}
                                    </Link>
                                ) : (
                                    <h3 className="font-semibold text-ts-text-primary text-base sm:text-lg mb-3">
                                        {productName}
                                    </h3>
                                )}

                                <div className="flex flex-col gap-2 text-xs text-ts-text-secondary mb-3">
                                    <span className="flex items-center gap-1">
                                        <Package className="w-3 h-3 text-ts-brand-blue shrink-0" />
                                        <span>Артикул: {productArticle}</span>
                                        {productArticle && (
                                            <button onClick={handleCopyArticle}
                                                    className="shrink-0 opacity-40 hover:opacity-100 transition-opacity"
                                                    title="Копировать артикул">
                                                {copied
                                                    ? <Check className="w-3 h-3 text-green-600"/>
                                                    : <Copy className="w-3 h-3 text-ts-text-secondary"/>
                                                }
                                            </button>
                                        )}
                                    </span>
                                    {item.warehouse && (
                                        <span className="flex items-center gap-1">
                                            <Building2 className="w-3 h-3 text-ts-brand-blue shrink-0" />
                                            <span>{item.warehouse}</span>
                                        </span>
                                    )}
                                    <span className="flex items-center gap-1 text-green-700 font-medium">
                                        <Package className="w-3 h-3 shrink-0" />
                                        <span>В наличии: {item.stock} шт.</span>
                                    </span>
                                </div>

                                <div className="text-sm font-medium text-ts-text-primary mb-1">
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

export const CartItem = memo(CartItemComponent, (prevProps, nextProps) => {
    const prev = prevProps.item;
    const next = nextProps.item;

    return prev.id === next.id
        && prev.quantity === next.quantity
        && prev.stock === next.stock
        && prev.price_amount === next.price_amount
        && prev.warehouse_id === next.warehouse_id
        && prev.warehouse === next.warehouse;
});
