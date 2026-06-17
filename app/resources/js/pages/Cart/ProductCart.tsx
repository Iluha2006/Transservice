import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, Trash2 } from 'lucide-react';

import { CartItem } from '@/components/Cart/CartItem';
import CartSummary from '@/components/Cart/CartSummary';
import { EmptyCart } from '@/components/Cart/EmptyCart';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ConfirmDialog } from '@/components/ui/notification';
import { appRoutes } from '@/lib/app-routes';
import { cartApi } from '@/services/cartApi';
import type { CartData } from '@/types/cart';

interface Props {
    cart: CartData | null;
}

export default function Cart({ cart }: Props) {
    const {name} = usePage<{name: string}>().props;
    const cartItems = cart?.items ?? [];

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price_amount * item.quantity, 0);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const deliveryPrice = totalPrice > 5000 ? 0 : 300;
    const finalPrice = totalPrice + deliveryPrice;

    function handleCheckout() {
        router.visit(appRoutes.checkout.index.url());
    }

    return (
        <>
            <Head title="Корзина">
                <meta name="robots" content="noindex, follow"/>
                <meta name="description" content={`Корзина покупок в интернет-магазине ${name}. Оформление заказа автозапчастей для коммерческого транспорта. Оптовые цены, гарантия качества.`}/>
                <meta property="og:title" content={`Корзина — ${name}`}/>
                <meta property="og:description" content={`Корзина покупок в оптовом гипермаркете автозапчастей ${name}. Оформление заказа с доставкой по России.`}/>
                <meta property="og:type" content="website"/>
            </Head>
            <Header />
            <main className="min-h-screen bg-linear-to-b from-ts-bg-gray to-ts-bg-gray py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-ts-text-primary mb-2">Корзина</h1>
                        <p className="text-ts-text-secondary">
                            {totalItems > 0
                                ? `Товаров ${totalItems} шт`
                                : 'Ваша корзина пуста'}
                        </p>
                    </div>

                    {cartItems.length === 0 ? (
                        <EmptyCart />
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

                            <div className="lg:col-span-2 space-y-4">
                                {cartItems.map((item) => (
                                    <CartItem key={item.offer_id} item={item} />
                                ))}

                                <div className="flex justify-between items-center pt-2">

                                    <ConfirmDialog
                                        title="Очистка корзины"
                                        message="Вы уверены, что хотите удалить все товары из корзины"
                                        confirmText="Да, очистить"
                                        cancelText="Отмена"
                                        onConfirm={() => cartApi.clear()}
                                        trigger={
                                            <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200 font-medium shadow-sm hover:translate-y-[-1px] active:translate-y-0 bg-ts-brand-blue-hover hover:bg-ts-brand-red text-white">
                                                <Trash2 className="w-4 h-4" />
                                                Очистить корзину
                                            </button>
                                        }
                                    />
                                    <Link
                                        href="/products"
                                        className="text-sm text-ts-brand-blue hover:text-ts-brand-blue-hover transition-colors flex items-center gap-1"
                                    >
                                        Продолжить покупки
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-1">
                                <CartSummary
                                    totalItems={totalItems}
                                    totalPrice={totalPrice}
                                    deliveryPrice={deliveryPrice}
                                    finalPrice={finalPrice}
                                    onCheckout={handleCheckout}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
