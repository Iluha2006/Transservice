import type {PageProps} from '@inertiajs/core';
import {Head, Link, usePage} from '@inertiajs/react';
import {User, Package, ShoppingBag, MapPin, Phone, Truck, ChevronRight, FileText} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {appRoutes} from '@/lib/app-routes';
import {cn} from '@/lib/utils';
import type {Auth} from '@/types/auth';
import type {OrderData} from '@/types/order';
import {formatPrice} from '@/utils/format';

interface OrdersPageProps extends PageProps {
    orders: {
        data: OrderData[];
        meta: {
            current_page: number;
            last_page: number;
            per_page: number;
            total: number;
        };
    } | null;
    status_group: 'active' | 'completed' | 'cancelled';
    auth: Auth;
}

const tabs = [
    {label: 'Профиль', href: appRoutes.profile.url(), icon: User},
    {label: 'Заказы', href: appRoutes.profileOrders.url('active'), icon: Package},
    {label: 'Документы', href: appRoutes.profileDocuments.url(), icon: FileText},
];

const statusSubTabs = [
    {label: 'Активные', key: 'active' as const},
    {label: 'Завершённые', key: 'completed' as const},
    {label: 'Отменённые', key: 'cancelled' as const},
];

const statusColors: Record<string, string> = {
    new: 'bg-blue-50 text-ts-brand-blue',
    confirmed: 'bg-blue-50 text-ts-brand-blue',
    processing: 'bg-amber-50 text-amber-700',
    shipped: 'bg-purple-50 text-purple-700',
    delivered: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-ts-brand-red',
    refunded: 'bg-gray-50 text-gray-600',
};

function pluralize(count: number, forms: [string, string, string]): string {
    if (count % 10 === 1 && count % 100 !== 11) {
        return forms[0];
    }

    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
        return forms[1];
    }

    return forms[2];
}

export default function ProfileOrders() {
    const {orders, status_group} = usePage<OrdersPageProps>().props;

    return (
        <>
            <Head title="Мои заказы"/>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-10">
                    <h1 className="text-2xl font-semibold text-ts-text-primary mb-6">Личный кабинет</h1>

                    <div className="flex flex-col lg:flex-row gap-6">
                        <aside className="lg:w-64 shrink-0">
                            <nav className="bg-white rounded-lg shadow-sm overflow-hidden">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    const isActive = tab.href.startsWith(appRoutes.profileOrders.url());

                                    return (
                                        <Link
                                            key={tab.label}
                                            href={tab.href}
                                            className={cn(
                                                'flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-l-2',
                                                isActive
                                                    ? 'bg-ts-brand-blue/5 text-ts-brand-blue border-l-ts-brand-blue'
                                                    : 'text-ts-text-primary border-l-transparent hover:bg-ts-bg-gray hover:border-l-ts-border-input',
                                            )}
                                        >
                                            <Icon className="w-4 h-4 shrink-0"/>
                                            {tab.label}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </aside>

                        <div className="flex-1 min-w-0">
                            <div className="flex gap-1 mb-6 bg-white rounded-lg shadow-sm p-1">
                                {statusSubTabs.map((sub) => {
                                    const isActive = status_group === sub.key;

                                    return (
                                        <Link
                                            key={sub.key}
                                            href={appRoutes.profileOrders.url(sub.key)}
                                            className={cn(
                                                'flex-1 px-4 py-2 text-sm font-medium rounded-md text-center transition-colors',
                                                isActive
                                                    ? 'bg-ts-brand-blue text-white'
                                                    : 'text-ts-text-primary hover:bg-ts-bg-gray',
                                            )}
                                        >
                                            {sub.label}
                                        </Link>
                                    );
                                })}
                            </div>

                            {orders === null ? (
                                <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                                    <Package className="w-12 h-12 text-ts-text-secondary mx-auto mb-4"/>
                                    <p className="text-ts-text-secondary">
                                        Для оформления заказов необходимо активировать аккаунт и привязать контрагента.
                                    </p>
                                </div>
                            ) : orders.data.length === 0 ? (
                                <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                                    <Package className="w-12 h-12 text-ts-text-secondary mx-auto mb-4"/>
                                    <p className="text-ts-text-secondary">Нет заказов в этой категории.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {orders.data.map((order) => (
                                        <Link
                                            key={order.id}
                                            href={appRoutes.profileOrderShow.url(order.id)}
                                            className="block bg-white rounded-lg shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow"
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <span
                                                        className="text-sm font-semibold text-ts-text-primary whitespace-nowrap">
                                                        {order.number}
                                                    </span>
                                                    <span className={cn(
                                                        'text-xs font-medium px-2 py-0.5 rounded-full',
                                                        statusColors[order.status] ?? 'bg-gray-50 text-gray-600',
                                                    )}>
                                                        {order.status_name}
                                                    </span>
                                                </div>
                                                <ChevronRight className="w-5 h-5 text-ts-text-secondary shrink-0"/>
                                            </div>

                                            <div className="flex items-center justify-between text-sm mb-2">
                                                <span className="text-ts-text-secondary">
                                                    {order.created_at}
                                                </span>
                                                <span className="font-semibold text-ts-text-primary text-base">
                                                    {formatPrice(order.total)}
                                                </span>
                                            </div>

                                            <div
                                                className="flex flex-wrap items-center gap-2 text-xs text-ts-text-secondary">
                                                <span className="inline-flex items-center gap-1">
                                                    <ShoppingBag className="w-3.5 h-3.5"/>
                                                    {order.items_count} {pluralize(order.items_count, ['позиция', 'позиции', 'позиций'])}
                                                </span>
                                                {order.customer_name && (
                                                    <span className="inline-flex items-center gap-1">
                                                        <Phone className="w-3.5 h-3.5"/>
                                                        {order.customer_phone}
                                                    </span>
                                                )}
                                                {order.delivery?.delivery_type === 'pickup' ? (
                                                    <span
                                                        className="inline-flex items-center gap-1 truncate max-w-[200px] sm:max-w-[300px]">
                                                        <MapPin className="w-3.5 h-3.5 shrink-0"/>
                                                        <span className="truncate">{order.delivery.pickup_point_name ?? order.delivery_address}</span>
                                                    </span>
                                                ) : order.delivery?.delivery_type === 'transport_company' ? (
                                                    <span
                                                        className="inline-flex items-center gap-1 truncate max-w-[250px] sm:max-w-[350px]">
                                                        <Truck className="w-3.5 h-3.5 shrink-0"/>
                                                        <span className="truncate">
                                                            {order.delivery.transport_company_name}
                                                            {order.delivery.transport_delivery_method_label && (
                                                                <span className="text-ts-text-secondary/60"> · {order.delivery.transport_delivery_method_label}</span>
                                                            )}
                                                        </span>
                                                    </span>
                                                ) : order.delivery_address && (
                                                    <span
                                                        className="inline-flex items-center gap-1 truncate max-w-[200px] sm:max-w-[300px]">
                                                        <MapPin className="w-3.5 h-3.5 shrink-0"/>
                                                        <span className="truncate">{order.delivery_address}</span>
                                                    </span>
                                                )}
                                            </div>

                                            {order.items.length > 0 && (
                                                <div
                                                    className="mt-2 pt-2 border-t border-ts-bg-gray text-xs text-ts-text-secondary">
                                                    {order.items.slice(0, 2).map((item, i) => (
                                                        <div key={i} className="truncate">
                                                            {item.product_name}
                                                            {item.product_code && <span
                                                                className="text-ts-text-secondary/60"> · {item.product_code}</span>}
                                                        </div>
                                                    ))}
                                                    {order.items.length > 2 && (
                                                        <div className="text-ts-text-secondary/60 mt-0.5">
                                                            +
                                                            ещё {order.items.length - 2} {pluralize(order.items.length - 2, ['позиция', 'позиции', 'позиций'])}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </main>

                <Footer/>
            </div>
        </>
    );
}
