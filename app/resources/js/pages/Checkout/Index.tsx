import { Head, router, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Building, CreditCard, Package, Truck, User } from 'lucide-react';
import { useEffect } from 'react';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import InputError from '@/components/input-error';
import PhoneInput from '@/components/phone-input';
import { useInfoModal } from '@/contexts/modal-context';
import { appRoutes } from '@/lib/app-routes';
import type { CartData } from '@/types/cart';
import { formatPrice } from '@/utils/format';

interface Props {
    cart?: CartData;
    user?: {
        name: string;
        lastname: string | null;
        phone: string | null;
        email: string;
    };
    activationRequired?: boolean;
}

export default function CheckoutIndex({ cart, user, activationRequired }: Props) {
    const {name} = usePage<{name: string}>().props;
    const infoModal = useInfoModal();

    useEffect(() => {
        if (activationRequired) {
            infoModal.open(
                'Аккаунт не активирован',
                'Заказ можно оформить только после активации аккаунта и привязки контрагента. Пожалуйста, свяжитесь с менеджером для завершения регистрации.',
                () => router.visit('/cart'),
            );
        }
    }, [activationRequired, infoModal]);
    const form = useForm({
        name: user ? [user.lastname, user.name].filter(Boolean).join(' ') || '' : '',
        phone: user?.phone || '',
        email: user?.email || '',
        delivery_address: '',
        comment: '',
    });

    const cartItems = cart?.items ?? [];
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price_amount * item.quantity, 0);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post(appRoutes.checkout.store.url(), {
            preserveScroll: true,
        });
    }

    if (activationRequired) {
        return (
            <>
                <Head title="Аккаунт не активирован">
                    <meta name="robots" content="noindex, follow"/>
                    <meta name="description" content={`Оформление заказа в ${name}. Для продолжения необходимо активировать аккаунт и привязать контрагента. Свяжитесь с менеджером.`}/>
                    <meta property="og:title" content={`Аккаунт не активирован — ${name}`}/>
                    <meta property="og:description" content={`Для оформления заказа необходима активация аккаунта. Обратитесь к менеджеру ${name}.`}/>
                    <meta property="og:type" content="website"/>
                </Head>
                <Header />
                <div className="min-h-screen bg-ts-bg-gray" />
                <Footer />
            </>
        );
    }

    return (
        <>
            <Head title="Оформление заказа">
                <meta name="robots" content="noindex, follow"/>
                <meta name="description" content={`Оформление заказа автозапчастей в ${name}. Укажите контактные данные и адрес доставки. Безопасная оплата, гарантия качества, доставка по всей России.`}/>
                <meta property="og:title" content={`Оформление заказа — ${name}`}/>
                <meta property="og:description" content="Оформление заказа автозапчастей для коммерческого транспорта. Контактные данные, адрес доставки, состав заказа."/>
                <meta property="og:type" content="website"/>
            </Head>
            <Header />
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-6 sm:py-8 lg:py-10">
                    <div className="mb-6">
                        <a
                            href="/cart"
                            className="inline-flex items-center gap-1.5 text-sm text-ts-text-secondary hover:text-ts-brand-blue transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Вернуться в корзину
                        </a>
                    </div>

                    <h1 className="text-2xl sm:text-3xl lg:text-3xl font-bold text-ts-text-primary mb-8">
                        Оформление заказа
                    </h1>

                    <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-4 sm:p-6">
                                <h2 className="text-lg font-semibold text-ts-text-primary mb-5 flex items-center gap-2">
                                    <User className="w-5 h-5 text-ts-brand-blue shrink-0" />
                                    Контактные данные
                                </h2>

                                <div className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-medium text-ts-text-primary mb-1.5"
                                        >
                                            Полное имя <span className="text-ts-brand-red">*</span>
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            value={form.data.name}
                                            onChange={(e) => form.setData('name', e.target.value)}
                                            placeholder="Иванов Иван Иванович"
                                            className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 transition-shadow disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
                                        />
                                        <InputError message={form.errors.name} />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label
                                                htmlFor="phone"
                                                className="block text-sm font-medium text-ts-text-primary mb-1.5"
                                            >
                                                Телефон <span className="text-ts-brand-red">*</span>
                                            </label>
                                            <PhoneInput
                                                id="phone"
                                                value={form.data.phone}
                                                onChange={(v) => form.setData('phone', v)}
                                                placeholder="+7 (___) ___-__-__"
                                                className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 transition-shadow disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
                                            />
                                            <InputError message={form.errors.phone} />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="block text-sm font-medium text-ts-text-primary mb-1.5"
                                            >
                                                Email <span className="text-ts-brand-red">*</span>
                                            </label>
                                            <input
                                                id="email"
                                                type="email"
                                                value={form.data.email}
                                                onChange={(e) => form.setData('email', e.target.value)}
                                                placeholder="email@example.com"
                                                className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 transition-shadow disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
                                            />
                                            <InputError message={form.errors.email} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-4 sm:p-6">
                                <h2 className="text-lg font-semibold text-ts-text-primary mb-5 flex items-center gap-2">
                                    <Truck className="w-5 h-5 text-ts-brand-blue shrink-0" />
                                    Доставка
                                </h2>

                                <div>
                                    <label
                                        htmlFor="delivery_address"
                                        className="block text-sm font-medium text-ts-text-primary mb-1.5"
                                    >
                                        Адрес доставки <span className="text-ts-brand-red">*</span>
                                    </label>
                                    <textarea
                                        id="delivery_address"
                                        rows={3}
                                        value={form.data.delivery_address}
                                        onChange={(e) => form.setData('delivery_address', e.target.value)}
                                        placeholder="Город, улица, дом, офис/квартира"
                                        className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent transition-shadow resize-none disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
                                    />
                                    <InputError message={form.errors.delivery_address} />
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-4 sm:p-6">
                                <h2 className="text-lg font-semibold text-ts-text-primary mb-5 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-ts-brand-blue shrink-0" />
                                    Комментарий к заказу
                                </h2>

                                <div>
                                    <label
                                        htmlFor="comment"
                                        className="block text-sm font-medium text-ts-text-primary mb-1.5"
                                    >
                                        Примечание
                                    </label>
                                    <textarea
                                        id="comment"
                                        rows={3}
                                        value={form.data.comment}
                                        onChange={(e) => form.setData('comment', e.target.value)}
                                        placeholder="Ваш комментарий к заказу (необязательно)"
                                        className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent transition-shadow resize-none disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
                                    />
                                    <InputError message={form.errors.comment} />
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="lg:sticky lg:top-4 space-y-6">
                                <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-4 sm:p-6">
                                    <h2 className="text-lg font-semibold text-ts-text-primary mb-4 flex items-center gap-2">
                                        <Package className="w-5 h-5 text-ts-brand-blue shrink-0" />
                                        Состав заказа
                                    </h2>

                                    <div className="space-y-3 divide-y divide-ts-bg-gray">
                                        {cartItems.slice(0, 4).map((item) => (
                                            <div
                                                key={item.offer_id}
                                                className="flex items-start gap-3 pt-3 first:pt-0"
                                            >
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-medium text-ts-text-primary truncate">
                                                        {item.product?.name ?? 'Товар'}
                                                    </p>
                                                    {item.product?.code && (
                                                        <p className="text-xs text-ts-text-secondary mt-0.5">
                                                            Арт. {item.product.code}
                                                        </p>
                                                    )}
                                                    <div className="flex justify-between items-center mt-1.5">
                                                        <span className="text-xs text-ts-text-secondary">
                                                            {item.quantity} шт × {formatPrice(item.price_amount)}
                                                        </span>
                                                        <span className="text-sm font-semibold text-ts-text-primary">
                                                            {formatPrice(item.subtotal)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}

                                        {cartItems.length > 4 && (
                                            <div className="pt-3 text-center">
                                                <span className="text-sm text-ts-text-secondary">
                                                    И ещё {cartItems.length - 4} товар(ов)
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-4 sm:p-6">
                                    <h2 className="text-lg font-semibold text-ts-text-primary mb-4 flex items-center gap-2">
                                        <Building className="w-5 h-5 text-ts-brand-blue shrink-0" />
                                        Итого
                                    </h2>

                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-ts-text-secondary">
                                                Товары ({totalItems} шт.)
                                            </span>
                                            <span className="font-medium text-ts-text-primary">
                                                {formatPrice(totalPrice)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="border-t border-ts-border-input pt-4 mt-4">
                                        <div className="flex justify-between items-baseline">
                                            <span className="text-base font-semibold text-ts-text-primary">
                                                К оплате
                                            </span>
                                            <span className="text-xl font-semibold text-ts-brand-blue">
                                                {formatPrice(totalPrice)}
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={form.processing}
                                        className="w-full mt-5 py-3 px-4 text-white font-medium rounded-md transition-all duration-150 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ts-brand-blue disabled:opacity-50 disabled:cursor-not-allowed bg-ts-brand-red flex items-center justify-center"
                                    >
                                        {form.processing ? (
                                            <>
                                                <svg
                                                    className="animate-spin h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <circle
                                                        className="opacity-25"
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                        stroke="currentColor"
                                                        strokeWidth="4"
                                                    />
                                                    <path
                                                        className="opacity-75"
                                                        fill="currentColor"
                                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                                    />
                                                </svg>
                                                Оформляем...
                                            </>
                                        ) : (
                                            <>
                                                Подтвердить заказ
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </main>
            </div>
            <Footer />
        </>
    );
}
