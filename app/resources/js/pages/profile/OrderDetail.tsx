import type {PageProps} from '@inertiajs/core';
import {Head, Link, usePage, router} from '@inertiajs/react';
import {User, ArrowLeft, Package as PackageIcon, Mail, Truck, CreditCard, Clock, AlertCircle, CheckCircle, XCircle, FileText} from 'lucide-react';
import {useState} from 'react';
import {toast} from 'sonner';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel} from '@/components/ui/alert-dialog';
import {appRoutes} from '@/lib/app-routes';
import {cn} from '@/lib/utils';
import type {Auth} from '@/types/auth';
import type {OrderDetailData} from '@/types/order';
import {formatPrice} from '@/utils/format';

interface OrderDetailPageProps extends PageProps {
    order: OrderDetailData;
    auth: Auth;
}

const tabs = [
    {label: 'Профиль', href: appRoutes.profile.url(), icon: User},
    {label: 'Заказы', href: appRoutes.profileOrders.url('active'), icon: PackageIcon},
    {label: 'Документы', href: appRoutes.profileDocuments.url(), icon: FileText},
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

const statusIcons: Record<string, React.ReactNode> = {
    new: <Clock className="w-3.5 h-3.5" />,
    confirmed: <CheckCircle className="w-3.5 h-3.5" />,
    processing: <Clock className="w-3.5 h-3.5" />,
    shipped: <Truck className="w-3.5 h-3.5" />,
    delivered: <CheckCircle className="w-3.5 h-3.5" />,
    cancelled: <XCircle className="w-3.5 h-3.5" />,
    refunded: <AlertCircle className="w-3.5 h-3.5" />,
};

export default function ProfileOrderDetail() {
    const {order} = usePage<OrderDetailPageProps>().props;
    const [cancelDialogOpen, setCancelDialogOpen] = useState(false);

    const handleCancelConfirm = () => {
        router.post(appRoutes.profileOrderCancel.url(order.id), {}, {
            preserveScroll: true,
            onError: (errors) => {
                const msg = Array.isArray(errors.cancel) ? errors.cancel[0] : errors.cancel;
                toast.error(msg || 'Ошибка при отмене заказа');
            },
            onFinish: () => {
                setCancelDialogOpen(false);
            },
        });
    };

    return (
        <>
            <Head title={`Заказ ${order.number}`} />
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header />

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
                                            <Icon className="w-4 h-4 shrink-0" />
                                            {tab.label}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </aside>

                        <div className="flex-1 min-w-0">
                            <Link
                                href={appRoutes.profileOrders.url('active')}
                                className="inline-flex items-center gap-1.5 text-sm text-ts-text-secondary hover:text-ts-text-primary mb-4 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Назад к заказам
                            </Link>

                            <div className="bg-white rounded-lg shadow-sm border border-ts-border-input overflow-hidden mb-6">
                                <div className="p-5 sm:p-6 border-b border-ts-bg-gray">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-ts-text-secondary uppercase tracking-wider font-medium">
                                                Номер заказа
                                            </p>
                                            <p className="text-xl font-bold text-ts-text-primary font-mono">
                                                {order.number}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={cn(
                                                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium',
                                                statusColors[order.status] ?? 'bg-gray-50 text-gray-600',
                                            )}>
                                                {statusIcons[order.status]}
                                                {order.status_name}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-sm">
                                        <div>
                                            <span className="text-ts-text-secondary">Дата создания:</span>
                                            <p className="font-medium text-ts-text-primary">{order.created_at}</p>
                                        </div>
                                        <div>
                                            <span className="text-ts-text-secondary">Дата обновления:</span>
                                            <p className="font-medium text-ts-text-primary">{order.updated_at}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-5 sm:p-6">
                                    <h3 className="text-sm font-semibold text-ts-text-primary mb-3 flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-ts-brand-blue shrink-0" />
                                        Контактная информация
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                                        <div>
                                            <span className="text-ts-text-secondary">Клиент:</span>
                                            <p className="font-medium text-ts-text-primary">{order.customer_name}</p>
                                        </div>
                                        <div>
                                            <span className="text-ts-text-secondary">Телефон:</span>
                                            <p className="font-medium text-ts-text-primary">{order.customer_phone}</p>
                                        </div>
                                        <div>
                                            <span className="text-ts-text-secondary">Email:</span>
                                            <p className="font-medium text-ts-text-primary">{order.customer_email}</p>
                                        </div>
                                    </div>
                                </div>

                                {(order.delivery || order.delivery_address) && (
                                    <div className="p-5 sm:p-6 border-t border-ts-bg-gray">
                                        <h3 className="text-sm font-semibold text-ts-text-primary mb-3 flex items-center gap-2">
                                            <Truck className="w-4 h-4 text-ts-brand-blue shrink-0" />
                                            Доставка
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                            {order.delivery?.delivery_type_label && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Способ получения:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.delivery.delivery_type_label}</p>
                                                </div>
                                            )}
                                            {order.delivery?.delivery_type === 'pickup' && order.delivery.pickup_point_name && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Пункт выдачи:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.delivery.pickup_point_name}</p>
                                                </div>
                                            )}
                                            {order.delivery?.delivery_type === 'pickup' && order.delivery.pickup_point_address && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Адрес ПВЗ:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.delivery.pickup_point_address}</p>
                                                </div>
                                            )}
                                            {order.delivery?.delivery_type === 'transport_company' && order.delivery.transport_company_name && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Компания:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.delivery.transport_company_name}</p>
                                                </div>
                                            )}
                                            {order.delivery?.delivery_type === 'transport_company' && order.delivery.transport_delivery_method_label && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Тип доставки:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.delivery.transport_delivery_method_label}</p>
                                                </div>
                                            )}
                                            {order.delivery_cost > 0 && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Стоимость:</span>
                                                    <p className="font-medium text-ts-text-primary">
                                                        {formatPrice(order.delivery_cost)}
                                                    </p>
                                                </div>
                                            )}
                                            {order.delivery_tracking_number && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Трек-номер:</span>
                                                    <p className="font-medium text-ts-text-primary font-mono">{order.delivery_tracking_number}</p>
                                                </div>
                                            )}
                                            {order.delivery_address && (
                                                <div className="sm:col-span-2">
                                                    <span className="text-ts-text-secondary">Адрес доставки:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.delivery_address}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {(order.payment_type || order.payment_status) && (
                                    <div className="p-5 sm:p-6 border-t border-ts-bg-gray">
                                        <h3 className="text-sm font-semibold text-ts-text-primary mb-3 flex items-center gap-2">
                                            <CreditCard className="w-4 h-4 text-ts-brand-blue shrink-0" />
                                            Оплата
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                            {order.payment_type && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Способ:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.payment_type}</p>
                                                </div>
                                            )}
                                            {order.payment_status && (
                                                <div>
                                                    <span className="text-ts-text-secondary">Статус:</span>
                                                    <p className="font-medium text-ts-text-primary">{order.payment_status}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {order.comment && (
                                    <div className="p-5 sm:p-6 border-t border-ts-bg-gray">
                                        <h3 className="text-sm font-semibold text-ts-text-primary mb-2">Комментарий</h3>
                                        <p className="text-sm text-ts-text-primary">{order.comment}</p>
                                    </div>
                                )}
                            </div>

                            <div className="bg-white rounded-lg shadow-sm border border-ts-border-input overflow-hidden mb-6">
                                <div className="p-5 sm:p-6">
                                    <h2 className="text-base font-semibold text-ts-text-primary mb-4 flex items-center gap-2">
                                        <PackageIcon className="w-4 h-4 text-ts-brand-blue shrink-0" />
                                        Состав заказа
                                    </h2>

                                    <div className="hidden sm:block">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="border-b border-ts-bg-gray">
                                                    <th className="text-left text-xs text-ts-text-secondary font-medium pb-2 pr-2">Наименование</th>
                                                    <th className="text-center text-xs text-ts-text-secondary font-medium pb-2 px-2 w-20">Кол-во</th>
                                                    <th className="text-right text-xs text-ts-text-secondary font-medium pb-2 px-2 w-28">Цена</th>
                                                    <th className="text-right text-xs text-ts-text-secondary font-medium pb-2 pl-2 w-28">Сумма</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {order.items.map((item, idx) => (
                                                    <tr key={idx} className="border-b border-ts-bg-gray last:border-0">
                                                        <td className="py-3 pr-2">
                                                            <p className="font-medium text-ts-text-primary">{item.product_name}</p>
                                                            {item.product_code && (
                                                                <p className="text-xs text-ts-text-secondary font-mono">Арт. {item.product_code}</p>
                                                            )}
                                                        </td>
                                                        <td className="text-center py-3 px-2 text-ts-text-primary whitespace-nowrap">
                                                            {item.quantity} шт
                                                        </td>
                                                        <td className="text-right py-3 px-2 text-ts-text-secondary whitespace-nowrap">
                                                            {formatPrice(item.price_amount)}
                                                        </td>
                                                        <td className="text-right py-3 pl-2 text-ts-text-primary font-medium whitespace-nowrap">
                                                            {formatPrice(item.total_amount)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="sm:hidden space-y-3">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="py-2 border-b border-ts-bg-gray last:border-0">
                                                <p className="text-sm font-medium text-ts-text-primary">{item.product_name}</p>
                                                {item.product_code && (
                                                    <p className="text-xs text-ts-text-secondary font-mono">Арт. {item.product_code}</p>
                                                )}
                                                <div className="flex justify-between items-center mt-1 text-sm">
                                                    <span className="text-ts-text-secondary">{item.quantity} шт × {formatPrice(item.price_amount)}</span>
                                                    <span className="font-medium text-ts-text-primary">{formatPrice(item.total_amount)}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-col items-end gap-1 pt-4 mt-2 border-t border-ts-border-input">
                                        {order.discount_amount > 0 && (
                                            <div className="flex justify-between w-full sm:w-64 text-sm">
                                                <span className="text-ts-text-secondary">Скидка</span>
                                                <span className="text-ts-brand-red font-medium">
                                                    -{formatPrice(order.discount_amount)}
                                                </span>
                                            </div>
                                        )}
                                        {order.delivery_cost > 0 && (
                                            <div className="flex justify-between w-full sm:w-64 text-sm">
                                                <span className="text-ts-text-secondary">Доставка</span>
                                                <span className="font-medium text-ts-text-primary">
                                                    {formatPrice(order.delivery_cost)}
                                                </span>
                                            </div>
                                        )}
                                        <div className="flex justify-between w-full sm:w-64 text-base pt-1 border-t border-ts-bg-gray">
                                            <span className="font-semibold text-ts-text-primary">Итого</span>
                                            <span className="font-bold text-ts-brand-blue text-lg">
                                                {formatPrice(order.total)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {order.status_history.length > 0 && (
                                <div className="bg-white rounded-lg shadow-sm border border-ts-border-input overflow-hidden mb-6">
                                    <div className="p-5 sm:p-6">
                                        <h3 className="text-sm font-semibold text-ts-text-primary mb-4 flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-ts-brand-blue shrink-0" />
                                            История статусов
                                        </h3>
                                        <div className="space-y-3">
                                            {order.status_history.map((entry, idx) => (
                                                <div key={idx} className="flex items-start gap-3 text-sm">
                                                    <div className="min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <span className={cn(
                                                                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
                                                                statusColors[entry.status] ?? 'bg-gray-50 text-gray-600',
                                                            )}>
                                                                {statusIcons[entry.status]}
                                                                {entry.status_name}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-ts-text-secondary mt-0.5">
                                                            {entry.changed_at}
                                                        </p>
                                                        {entry.comment && (
                                                            <p className="text-xs text-ts-text-primary mt-0.5">{entry.comment}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {order.linked_documents.length > 0 && (
                                <div className="bg-white rounded-lg shadow-sm border border-ts-border-input overflow-hidden mb-6">
                                    <div className="p-5 sm:p-6">
                                        <h3 className="text-sm font-semibold text-ts-text-primary mb-4 flex items-center gap-2">
                                            <FileText className="w-4 h-4 text-ts-brand-blue shrink-0" />
                                            Связанные документы
                                        </h3>
                                        <div className="divide-y divide-ts-bg-gray">
                                            {order.linked_documents.map((doc, idx) => (
                                                <div key={idx} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="w-8 h-8 rounded-full bg-ts-brand-blue/10 flex items-center justify-center shrink-0">
                                                            <FileText className="w-4 h-4 text-ts-brand-blue" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-medium text-ts-text-primary truncate">
                                                                {doc.type_name} №{doc.number}
                                                            </p>
                                                            {doc.external_id && (
                                                                <p className="text-xs text-ts-text-secondary font-mono">
                                                                    Внешний ID: {doc.external_id}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center gap-3">
                                {order.can_cancel && (
                                    <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
                                        <AlertDialogTrigger asChild>
                                            <button className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-ts-brand-red rounded-md hover:bg-ts-brand-red-hover transition-colors focus:outline-2 focus:outline-ts-brand-red focus:outline-offset-2">
                                                <XCircle className="w-4 h-4" />
                                                Отменить заказ
                                            </button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Отмена заказа</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Вы уверены, что хотите отменить заказ <span className="font-mono font-medium text-ts-text-primary">{order.number}</span>?
                                                    Это действие нельзя отменить.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel className="border-ts-border-input text-ts-text-primary hover:bg-ts-bg-gray hover:text-ts-text-primary">
                                                    Оставить
                                                </AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={handleCancelConfirm}
                                                    className="bg-ts-brand-red text-white hover:bg-ts-brand-red-hover border-0"
                                                >
                                                    Отменить заказ
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                )}
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}
