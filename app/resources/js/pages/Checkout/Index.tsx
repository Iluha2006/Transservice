import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Building, Building2, CreditCard, Package, Truck, User } from 'lucide-react';
import React, { useEffect, useMemo, useRef } from 'react';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import InputError from '@/components/input-error';
import PhoneInput from '@/components/phone-input';
import { useInfoModal } from '@/contexts/modal-context';
import { appRoutes } from '@/lib/app-routes';
import type { CartData } from '@/types/cart';
import type { PickupPointData, TransportCompanyData } from '@/types/delivery';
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
    deliveryOptions?: {
        pickup_points: PickupPointData[];
        transport_companies: TransportCompanyData[];
    };
}

type DeliveryType = 'pickup' | 'transport_company' | '';

const typeLabels: Record<string, string> = {
    pickup: 'Самовывоз',
    transport_company: 'Транспортная компания',
};

export default function CheckoutIndex({ cart, user, activationRequired, deliveryOptions }: Props) {
    const {name} = usePage<{name: string}>().props;
    const infoModalRef = useRef(useInfoModal());

    useEffect(() => {
        if (activationRequired) {
            infoModalRef.current.open(
                'Аккаунт не активирован',
                'Заказ можно оформить только после активации аккаунта и привязки контрагента. Пожалуйста, свяжитесь с менеджером для завершения регистрации.',
                () => router.visit(appRoutes.cart.index.url()),
            );
        }
    }, [activationRequired]);

    const pickupPoints = useMemo(() => deliveryOptions?.pickup_points ?? [], [deliveryOptions]);
    const transportCompanies = useMemo(() => deliveryOptions?.transport_companies ?? [], [deliveryOptions]);

    const form = useForm({
        name: user ? [user.lastname, user.name].filter(Boolean).join(' ') || '' : '',
        phone: user?.phone || '',
        email: user?.email || '',
        delivery_address: '',
        comment: '',
        delivery_type: '' as DeliveryType,
        pickup_point_id: null as string | null,
        transport_company_id: null as string | null,
        transport_delivery_method: '' as string,
    });

    const pickupPoint = useMemo(() => {
        if (!form.data.pickup_point_id) {
            return null;
        }

        return pickupPoints.find((p) => p.id === form.data.pickup_point_id) ?? null;
    }, [form.data.pickup_point_id, pickupPoints]);

    const transportCompany = useMemo(() => {
        if (!form.data.transport_company_id) {
            return null;
        }

        return transportCompanies.find((tc) => tc.id === form.data.transport_company_id) ?? null;
    }, [form.data.transport_company_id, transportCompanies]);

    const deliveryMethods = useMemo(() => {
        if (!transportCompany) {
            return [];
        }

        return transportCompany.delivery_methods;
    }, [transportCompany]);

    const cartItems = cart?.items ?? [];
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price_amount * item.quantity, 0);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const deliveryDescription = useMemo(() => {
        if (form.data.delivery_type === 'pickup' && pickupPoint) {
            return pickupPoint.address;
        }

        if (form.data.delivery_type === 'transport_company' && transportCompany) {
            const method = deliveryMethods.find((m) => m.type === form.data.transport_delivery_method);
            const methodLabel = method?.label ?? form.data.transport_delivery_method;

            return `${transportCompany.name}, ${methodLabel}${form.data.delivery_address ? ` — ${form.data.delivery_address}` : ''}`;
        }

        return null;
    }, [form.data.delivery_type, form.data.delivery_address, form.data.transport_delivery_method, pickupPoint, transportCompany, deliveryMethods]);

    function submit(e: React.SyntheticEvent) {
        e.preventDefault();

        if (form.data.delivery_type === 'pickup' && pickupPoint) {
            form.setData('delivery_address', pickupPoint.address);
        }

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
                <meta name="description" content={`Оформление заказа автозапчастей в ${name}. Укажите контактные данные и способ доставки. Безопасная оплата, гарантия качества, доставка по всей России.`}/>
                <meta property="og:title" content={`Оформление заказа — ${name}`}/>
                <meta property="og:description" content="Оформление заказа автозапчастей для коммерческого транспорта. Контактные данные, способ доставки, состав заказа."/>
                <meta property="og:type" content="website"/>
            </Head>
            <Header />
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-6 sm:py-8 lg:py-10">
                    <div className="mb-6">
                        <Link
                            href={appRoutes.cart.index.url()}
                            className="inline-flex items-center gap-1.5 text-sm text-ts-text-secondary hover:text-ts-brand-blue transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Вернуться в корзину
                        </Link>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-ts-text-primary mb-8">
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
                                        <label htmlFor="name" className="block text-sm font-medium text-ts-text-primary mb-1.5">
                                            Полное имя <span className="text-ts-brand-red">*</span>
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            required
                                            value={form.data.name}
                                            onChange={(e) => form.setData('name', e.target.value)}
                                            placeholder="Иванов Иван Иванович"
                                            className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 transition-shadow disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
                                        />
                                        <InputError message={form.errors.name} />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-ts-text-primary mb-1.5">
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
                                            <label htmlFor="email" className="block text-sm font-medium text-ts-text-primary mb-1.5">
                                                Email <span className="text-ts-brand-red">*</span>
                                            </label>
                                            <input
                                                id="email"
                                                type="email"
                                                required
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
                                    Способ получения
                                </h2>

                                {/* Delivery type selector */}
                                <div className="flex flex-wrap gap-3 mb-6">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            form.setData('delivery_type', 'pickup');
                                            form.setData('delivery_address', '');
                                            form.setData('transport_company_id', null);
                                            form.setData('transport_delivery_method', '');
                                        }}
                                        className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-md border transition-colors ${
                                            form.data.delivery_type === 'pickup'
                                                ? 'bg-ts-brand-blue text-white border-ts-brand-blue'
                                                : 'bg-white text-ts-text-primary border-ts-border-input hover:border-ts-brand-blue'
                                        }`}
                                    >
                                        <Building2 className="w-4 h-4" />
                                        Самовывоз
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            form.setData('delivery_type', 'transport_company');
                                            form.setData('delivery_address', '');
                                            form.setData('pickup_point_id', null);
                                            form.setData('transport_delivery_method', '');
                                        }}
                                        className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-md border transition-colors ${
                                            form.data.delivery_type === 'transport_company'
                                                ? 'bg-ts-brand-blue text-white border-ts-brand-blue'
                                                : 'bg-white text-ts-text-primary border-ts-border-input hover:border-ts-brand-blue'
                                        }`}
                                    >
                                        <Truck className="w-4 h-4" />
                                        Транспортная компания
                                    </button>
                                </div>

                                <InputError message={form.errors.delivery_type} />

                                {/* Pickup point selection */}
                                {form.data.delivery_type === 'pickup' && (
                                    <div className="space-y-3">
                                        <label className="block text-sm font-medium text-ts-text-primary mb-2">
                                            Выберите пункт самовывоза <span className="text-ts-brand-red">*</span>
                                        </label>

                                        {pickupPoints.length === 0 ? (
                                            <p className="text-sm text-ts-text-secondary py-3">Пункты самовывоза временно недоступны</p>
                                        ) : (
                                            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                                                {pickupPoints.map((point) => (
                                                    <button
                                                        key={point.id}
                                                        type="button"
                                                        onClick={() => form.setData('pickup_point_id', point.id)}
                                                        className={`w-full text-left p-3 rounded-md border transition-colors ${
                                                            form.data.pickup_point_id === point.id
                                                                ? 'border-ts-brand-blue bg-blue-50'
                                                                : 'border-ts-border-input bg-white hover:border-ts-brand-blue'
                                                        }`}
                                                    >
                                                        <span className="block text-sm font-semibold text-ts-text-primary">{point.name}</span>
                                                        <span className="block text-xs text-ts-text-secondary mt-0.5">{point.address}</span>
                                                        {point.phone && (
                                                            <span className="block text-xs text-ts-text-secondary mt-0.5">{point.phone}</span>
                                                        )}
                                                        {point.opening_hours && (
                                                            <span className="block text-xs text-ts-text-secondary mt-0.5">{point.opening_hours}</span>
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {pickupPoint && (
                                            <div className="mt-3 p-3 bg-blue-50 border border-ts-brand-blue rounded-md text-sm text-ts-text-primary">
                                                <p className="font-medium">{pickupPoint.name}</p>
                                                <p className="text-ts-text-secondary mt-1">{pickupPoint.address}</p>
                                            </div>
                                        )}

                                        <InputError message={form.errors.pickup_point_id} />
                                    </div>
                                )}

                                {/* Transport company selection */}
                                {form.data.delivery_type === 'transport_company' && (
                                    <div className="space-y-5">
                                        <div>
                                            <label className="block text-sm font-medium text-ts-text-primary mb-2">
                                                Выберите транспортную компанию <span className="text-ts-brand-red">*</span>
                                            </label>

                                            {transportCompanies.length === 0 ? (
                                                <p className="text-sm text-ts-text-secondary py-3">Транспортные компании временно недоступны</p>
                                            ) : (
                                                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                                                    {transportCompanies.map((tc) => (
                                                        <button
                                                            key={tc.id}
                                                            type="button"
                                                            onClick={() => {
                                                                form.setData('transport_company_id', tc.id);
                                                                form.setData('transport_delivery_method', '');
                                                                form.setData('delivery_address', '');
                                                            }}
                                                            className={`w-full text-left p-3 rounded-md border transition-colors ${
                                                                form.data.transport_company_id === tc.id
                                                                    ? 'border-ts-brand-blue bg-blue-50'
                                                                    : 'border-ts-border-input bg-white hover:border-ts-brand-blue'
                                                            }`}
                                                        >
                                                            <span className="block text-sm font-semibold text-ts-text-primary">{tc.name}</span>
                                                            {tc.description && (
                                                                <span className="block text-xs text-ts-text-secondary mt-0.5">{tc.description}</span>
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                            <InputError message={form.errors.transport_company_id} />
                                        </div>

                                        {/* Delivery method selection */}
                                        {transportCompany && deliveryMethods.length > 0 && (
                                            <div>
                                                <label className="block text-sm font-medium text-ts-text-primary mb-2">
                                                    Способ доставки <span className="text-ts-brand-red">*</span>
                                                </label>
                                                <div className="flex flex-wrap gap-2">
                                                    {deliveryMethods.map((method) => (
                                                        <button
                                                            key={method.type}
                                                            type="button"
                                                            onClick={() => {
                                                                form.setData('transport_delivery_method', method.type);
                                                                form.setData('delivery_address', '');
                                                            }}
                                                             className={`flex items-center px-4 py-3 text-sm font-medium rounded-md border transition-colors ${
                                                                 form.data.transport_delivery_method === method.type
                                                                     ? 'bg-ts-brand-blue text-white border-ts-brand-blue'
                                                                     : 'bg-white text-ts-text-primary border-ts-border-input hover:border-ts-brand-blue'
                                                             }`}
                                                        >
                                                            <span>{method.label}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                                <InputError message={form.errors.transport_delivery_method} />
                                            </div>
                                        )}

                                        {/* Address for door/terminal delivery */}
                                        {(form.data.transport_delivery_method === 'door' || form.data.transport_delivery_method === 'terminal') && (
                                            <div>
                                                <label htmlFor="delivery_address" className="block text-sm font-medium text-ts-text-primary mb-1.5">
                                                    {form.data.transport_delivery_method === 'terminal' ? 'Адрес терминала' : 'Адрес доставки'} <span className="text-ts-brand-red">*</span>
                                                </label>
                                                <textarea
                                                    id="delivery_address"
                                                    rows={3}
                                                    value={form.data.delivery_address}
                                                    onChange={(e) => form.setData('delivery_address', e.target.value)}
                                                    placeholder="Город, улица, дом"
                                                    className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent transition-shadow resize-none disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
                                                />
                                                <InputError message={form.errors.delivery_address} />
                                            </div>
                                        )}

                                        {/* Show selected delivery details */}
                                        {form.data.transport_delivery_method && form.data.delivery_address && (
                                            <div className="p-3 bg-blue-50 border border-ts-brand-blue rounded-md text-sm text-ts-text-primary">
                                                {transportCompany && (
                                                    <p className="font-medium">{transportCompany.name}</p>
                                                )}
                                                <p className="text-ts-text-secondary mt-1">
                                                    {form.data.transport_delivery_method === 'terminal' ? 'Терминал' : 'Адрес'}: {form.data.delivery_address}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* No delivery type selected — address is not required */}
                                {form.data.delivery_type === '' && (
                                    <p className="text-sm text-ts-text-secondary py-2">
                                        Выберите способ получения, чтобы указать адрес или пункт самовывоза
                                    </p>
                                )}
                            </div>

                            <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-4 sm:p-6">
                                <h2 className="text-lg font-semibold text-ts-text-primary mb-5 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-ts-brand-blue shrink-0" />
                                    Комментарий к заказу
                                </h2>

                                <div>
                                    <label htmlFor="comment" className="block text-sm font-medium text-ts-text-primary mb-1.5">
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
                                            <div key={item.offer_id} className="flex items-start gap-3 pt-3 first:pt-0">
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

                                        {form.data.delivery_type !== '' && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-ts-text-secondary">Способ получения</span>
                                                <span className="font-medium text-ts-text-primary text-right max-w-[160px] truncate" title={deliveryDescription ?? ''}>
                                                    {typeLabels[form.data.delivery_type] ?? ''}
                                                </span>
                                            </div>
                                        )}

                                        {deliveryDescription && (
                                            <div className="text-xs text-ts-text-secondary leading-relaxed bg-ts-bg-gray rounded-md p-2">
                                                {deliveryDescription}
                                            </div>
                                        )}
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
                                                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                                </svg>
                                                Оформляем...
                                            </>
                                        ) : (
                                            <>Подтвердить заказ</>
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
