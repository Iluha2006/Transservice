import { Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle, Clock, MapPin, Package, ShoppingBag, Truck } from 'lucide-react';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { appRoutes } from '@/lib/app-routes';
import type { OrderDeliveryInfo } from '@/types/delivery';
import type { OrderData } from '@/types/order';
import { formatPrice } from '@/utils/format';

interface Props {
    order: OrderData;
}

export default function CheckoutSuccess({ order }: Props) {
    const {name} = usePage<{name: string}>().props;
    const delivery = order.delivery as OrderDeliveryInfo | undefined;

    return (
        <>
            <Head title="Заказ оформлен">
                <meta name="robots" content="noindex, follow"/>
                <meta name="description" content={`Заказ автозапчастей успешно оформлен в ${name}. Номер заказа, состав и статус. Наш менеджер свяжется с вами для подтверждения.`}/>
                <meta property="og:title" content={`Заказ оформлен — ${name}`}/>
                <meta property="og:description" content="Ваш заказ автозапчастей принят и передан в обработку. Менеджер свяжется с вами в ближайшее время."/>
                <meta property="og:type" content="website"/>
            </Head>
            <Header />
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-10 sm:py-16">
                    <div className="max-w-2xl mx-auto text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ts-bg-gray mb-5">
                            <CheckCircle className="w-8 h-8 text-ts-brand-blue" />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-ts-text-primary mb-3">
                            Заказ оформлен!
                        </h1>
                        <p className="text-ts-text-secondary text-sm sm:text-base">
                            Спасибо! Ваш заказ принят и передан в обработку.
                        </p>
                    </div>

                    <div className="max-w-2xl mx-auto space-y-5">
                        <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-5 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-ts-bg-gray mb-4">
                                <div>
                                    <p className="text-xs text-ts-text-secondary uppercase tracking-wider font-medium">Номер заказа</p>
                                    <p className="text-xl font-bold text-ts-text-primary font-mono">{order.number}</p>
                                </div>
                                <div className="text-left sm:text-right">
                                    <p className="text-xs text-ts-text-secondary uppercase tracking-wider font-medium">Статус</p>
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-ts-brand-blue">
                                        <Clock className="w-3.5 h-3.5" />
                                        {order.status_name}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                <div><span className="text-ts-text-secondary">Дата:</span><p className="font-medium text-ts-text-primary">{order.created_at}</p></div>
                                <div><span className="text-ts-text-secondary">Клиент:</span><p className="font-medium text-ts-text-primary">{order.customer_name}</p></div>
                                <div><span className="text-ts-text-secondary">Телефон:</span><p className="font-medium text-ts-text-primary">{order.customer_phone}</p></div>
                                <div><span className="text-ts-text-secondary">Email:</span><p className="font-medium text-ts-text-primary">{order.customer_email}</p></div>
                            </div>

                            {delivery && (
                                <div className="mt-4 pt-4 border-t border-ts-bg-gray">
                                    <span className="text-xs text-ts-text-secondary uppercase tracking-wider font-medium flex items-center gap-1.5 mb-3">
                                        <Truck className="w-3.5 h-3.5 text-ts-brand-blue" />
                                        Способ получения
                                    </span>

                                    {delivery.delivery_type === 'pickup' && (
                                        <div className="text-sm space-y-2">
                                            <p className="font-medium text-ts-text-primary">{delivery.delivery_type_label}</p>
                                            {delivery.pickup_point_name && (
                                                <p className="text-ts-text-secondary">
                                                    Пункт выдачи: <span className="font-medium text-ts-text-primary">{delivery.pickup_point_name}</span>
                                                </p>
                                            )}
                                            {delivery.pickup_point_address && (
                                                <p className="text-ts-text-secondary flex items-start gap-1.5">
                                                    <MapPin className="w-4 h-4 text-ts-brand-blue shrink-0 mt-0.5" />
                                                    <span className="font-medium text-ts-text-primary">{delivery.pickup_point_address}</span>
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {delivery.delivery_type === 'transport_company' && (
                                        <div className="text-sm space-y-2">
                                            <p className="font-medium text-ts-text-primary">{delivery.delivery_type_label}</p>
                                            {delivery.transport_company_name && (
                                                <p className="text-ts-text-secondary">
                                                    Компания: <span className="font-medium text-ts-text-primary">{delivery.transport_company_name}</span>
                                                </p>
                                            )}
                                            <p className="text-ts-text-secondary">
                                                Способ:                                                 <span className="font-medium text-ts-text-primary">{delivery.transport_delivery_method_label ?? ''}</span>
                                            </p>
                                            {delivery.delivery_address && (
                                                <p className="text-ts-text-secondary flex items-start gap-1.5">
                                                    <MapPin className="w-4 h-4 text-ts-brand-blue shrink-0 mt-0.5" />
                                                    {delivery.transport_delivery_method === 'terminal' ? 'Адрес терминала' : 'Адрес доставки'}: <span className="font-medium text-ts-text-primary">{delivery.delivery_address}</span>
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {!delivery.delivery_type && delivery.delivery_address && (
                                        <div className="text-sm">
                                            <p className="text-ts-text-secondary flex items-start gap-1.5">
                                                <MapPin className="w-4 h-4 text-ts-brand-blue shrink-0 mt-0.5" />
                                                <span className="font-medium text-ts-text-primary">{delivery.delivery_address}</span>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {order.comment && (
                                <div className="mt-4 pt-4 border-t border-ts-bg-gray">
                                    <span className="text-xs text-ts-text-secondary uppercase tracking-wider font-medium">Комментарий</span>
                                    <p className="mt-1 text-sm text-ts-text-primary">{order.comment}</p>
                                </div>
                            )}
                        </div>

                        <div className="bg-white rounded-lg shadow-sm border border-ts-border-input p-5 sm:p-6">
                            <h2 className="text-base font-semibold text-ts-text-primary mb-4 flex items-center gap-2">
                                <Package className="w-4 h-4 text-ts-brand-blue shrink-0" />
                                Состав заказа
                            </h2>

                            <div className="space-y-3">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center py-2 border-b border-ts-bg-gray last:border-0">
                                        <div className="min-w-0 flex-1 pr-4">
                                            <p className="text-sm font-medium text-ts-text-primary truncate">{item.product_name}</p>
                                            {item.product_code && <p className="text-xs text-ts-text-secondary">Арт. {item.product_code}</p>}
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="text-sm text-ts-text-secondary">{item.quantity} шт × {formatPrice(item.price_amount)}</p>
                                            <p className="text-sm font-semibold text-ts-text-primary">{formatPrice(item.total_amount)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-center pt-4 mt-2 border-t border-ts-border-input">
                                <span className="text-base font-semibold text-ts-text-primary">Итого</span>
                                <span className="text-xl font-bold text-ts-brand-blue">{formatPrice(order.total)}</span>
                            </div>
                        </div>

                        <div className="text-center pt-4 space-y-3">
                            <p className="text-sm text-ts-text-secondary">Наш менеджер свяжется с вами в ближайшее время для подтверждения заказа.</p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                                <Link href={appRoutes.home.url()} className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-ts-brand-blue rounded-md hover:opacity-90 transition-all focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2">
                                    <ShoppingBag className="w-4 h-4" /> На главную
                                </Link>
                                <Link href={appRoutes.profileOrders.url('active')} className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-ts-text-primary border border-ts-border-input rounded-md hover:bg-ts-bg-gray transition-all focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2">
                                    <Package className="w-4 h-4" /> Мои заказы
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </>
    );
}
