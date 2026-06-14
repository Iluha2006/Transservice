
import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';

import { CartItem } from '@/components/Cart/CartItem';
import CartSummary from '@/components/Cart/CartSummary';
import { EmptyCart } from '@/components/Cart/EmptyCart';


import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { clearCart } from '@/store/cartSlice';
import type { RootState } from '@/store/indexStore';
import { ConfirmDialog } from '..//../components/ui/notification';

export default function Cart() {
    const dispatch = useDispatch();
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const totalPrice = cartItems.reduce((sum: number, item: { price: number; quantity: number; }) => sum + item.price * item.quantity, 0);
    const totalItems = cartItems.reduce((sum: any, item: { quantity: any; }) => sum + item.quantity, 0);
     const deliveryPrice = totalPrice > 5000 ? 0 : 300;
    const finalPrice = totalPrice + deliveryPrice;



    return (
        <>
            <Head title="Корзина" />
            <Header />
            <div className="min-h-screen bg-linear-to-b from-gray-50 to-gray-100 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Корзина</h1>
                        <p className="text-gray-600">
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
                                    <CartItem key={item.id} item={item} />
                                ))}


                                <div className="flex justify-between items-center pt-2">


                                    <ConfirmDialog
                                        title="Очистка корзины"
                                        message="Вы уверены, что хотите удалить все товары из корзины"
                                        confirmText="Да, очистить"
                                        cancelText="Отмена"
                                        onConfirm={() => dispatch(clearCart())}
                                        trigger={
                                            <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200 font-medium shadow-sm hover:translate-y-[-1px] active:translate-y-0 bg-[#143C60] hover:bg-[#E31E24] text-white">
                                                <Trash2 className="w-4 h-4" />
                                                Очистить корзину
                                            </button>
                                        }
                                    />
                                    <Link
                                        href="/products"
                                        className="text-sm hover:text-blue-700 transition-colors flex items-center gap-1"
                                        style={{ color: 'rgb(26, 79, 126)' }}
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

                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}