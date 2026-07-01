import {useForm} from '@inertiajs/react';
import {Mail, Phone, Package, X} from 'lucide-react';
import {useRef, useEffect} from 'react';
import type {SyntheticEvent} from 'react';
import InputError from '@/components/input-error';
import PhoneInput from '@/components/phone-input';
import {useInfoModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';

interface ProductRequestModalProps {
    title?: string;
    data?: {
        productName: string;
        productArticle: string;
        warehouse?: string | null;
        email?: string | null;
        phone?: string | null;
        unitShortName?: string | null;
    };
    isOpen: boolean;
    onClose: (result?: any) => void;
}

export function ProductRequestModal(
    {
        title = 'Отправить запрос',
        data,
        isOpen,
        onClose,
    }: ProductRequestModalProps,
) {
    const infoModal = useInfoModal();
    const modalRef = useRef<HTMLDivElement>(null);
    const emailInputRef = useRef<HTMLInputElement>(null);
    const submittedRef = useRef(false);

    const unitLabel = data?.unitShortName ?? 'шт.';

    const {data: formData, setData, post, processing, errors, reset, clearErrors} = useForm({
        product_name: data?.productName ?? '',
        product_article: data?.productArticle ?? '',
        warehouse: data?.warehouse ?? '',
        email: data?.email ?? '',
        phone: data?.phone ?? '',
        quantity: 1,
        unit_short_name: data?.unitShortName ?? '',
    });

    useEffect(() => {
        if (isOpen && emailInputRef.current) {
            emailInputRef.current.focus();
        }
    }, [isOpen]);

    const handleClose = () => {
        reset();
        clearErrors();
        onClose();
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                handleClose();
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                handleClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (submittedRef.current) {
            return;
        }

        submittedRef.current = true;

        post(appRoutes.productRequest.url(), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                handleClose();
                setTimeout(() => {
                    infoModal.open('Запрос отправлен!', 'Спасибо за обращение! Мы свяжемся с вами в ближайшее время.');
                }, 100);
            },
            onError: () => {
                submittedRef.current = false;
            },
            onFinish: () => {
                submittedRef.current = false;
            },
        });
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[300] p-4">
            <div
                ref={modalRef}
                className="bg-white rounded-xl shadow-ts-lg w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col relative animate-in fade-in zoom-in duration-200"
            >
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 z-10 text-ts-text-secondary hover:text-ts-text-primary transition-colors"
                    aria-label="Закрыть"
                >
                    <X className="w-5 h-5"/>
                </button>

                <div className="flex-shrink-0 px-6 pt-6 pb-4">
                    <h2 className="text-xl font-bold text-ts-text-primary pr-8">{title}</h2>
                    <p className="text-sm text-ts-text-secondary mt-1">
                        Заполните форму, и мы свяжемся с вами для уточнения деталей.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 pb-6">

                    <div className="space-y-4">
                        <div className="p-3 rounded-lg bg-ts-bg-gray">
                            <p className="text-sm font-semibold text-ts-text-primary mb-2 flex items-center gap-2">
                                <Package className="w-4 h-4 text-ts-brand-blue shrink-0"/>
                                Информация о товаре
                            </p>
                            <p className="text-sm text-ts-text-primary">
                                {data?.productName ?? ''}
                            </p>
                            <p className="text-xs text-ts-text-secondary mt-0.5 font-mono">
                                Артикул: {data?.productArticle ?? ''}
                            </p>
                            {data?.warehouse && (
                                <p className="text-xs text-ts-text-secondary mt-0.5">
                                    Склад: {data.warehouse}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="product-request-email" className="text-sm font-medium text-ts-text-primary">
                                Email <span className="text-ts-brand-red">*</span>
                            </label>
                            <div className="relative mt-1.5">
                                <Mail
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                <input
                                    ref={emailInputRef}
                                    id="product-request-email"
                                    type="email"
                                    required
                                    disabled={processing}
                                    value={formData.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                    placeholder="example@mail.ru"
                                />
                            </div>
                            <InputError message={errors.email} className="mt-1"/>
                        </div>

                        <div>
                            <label htmlFor="product-request-phone" className="text-sm font-medium text-ts-text-primary">
                                Номер телефона <span className="text-ts-brand-red">*</span>
                            </label>
                            <div className="relative mt-1.5">
                                <Phone
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none z-10"/>
                                <PhoneInput
                                    id="product-request-phone"
                                    value={formData.phone}
                                    required
                                    onChange={(value) => setData('phone', value)}
                                    disabled={processing}
                                    placeholder="+7 (999) 123-45-67"
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                />
                            </div>
                            <InputError message={errors.phone} className="mt-1"/>
                        </div>

                        <div>
                            <label htmlFor="product-request-quantity" className="text-sm font-medium text-ts-text-primary">
                                Желаемое количество ({unitLabel}) <span className="text-ts-brand-red">*</span>
                            </label>
                            <input
                                id="product-request-quantity"
                                type="number"
                                min="1"
                                required
                                disabled={processing}
                                value={formData.quantity}
                                onChange={(e) => setData('quantity', parseInt(e.target.value) || 1)}
                                className="w-full px-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary mt-1.5"
                            />
                            <InputError message={errors.quantity} className="mt-1"/>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-ts-brand-blue text-white font-medium py-2.5 rounded-lg hover:bg-ts-brand-blue-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? 'Отправка...' : 'Отправить запрос'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
