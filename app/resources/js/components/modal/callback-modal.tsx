import {useForm} from '@inertiajs/react';
import {Phone, User, X} from 'lucide-react';
import {useRef, useEffect} from 'react';
import type {SyntheticEvent} from 'react';
import InputError from "@/components/input-error";
import PhoneInput from "@/components/phone-input";
import {Checkbox} from "@/components/ui/checkbox";
import {Label} from "@/components/ui/label";
import {useInfoModal} from "@/contexts/modal-context";
import {appRoutes} from "@/lib/app-routes";
import type {CompanyData} from "@/types";

interface CallbackModalProps {
    title?: string;
    data?: {
        locationName?: string,
        company?: CompanyData | null,
    };
    isOpen: boolean;
    onClose: (result?: any) => void;
}

export function CallbackModal(
    {
        title = 'Заказать обратный звонок',
        data,
        isOpen,
        onClose,
    }: CallbackModalProps
) {
    const infoModal = useInfoModal();
    const modalRef = useRef<HTMLDivElement>(null);
    const nameInputRef = useRef<HTMLInputElement>(null);
    const submittedRef = useRef(false);
    const company = data?.company;

    const {data: formData, setData, post, transform, processing, errors, reset, clearErrors} = useForm({
        name: '',
        phone: '',
        comment: '',
        agree_to_processing_policy: false,
    });

    useEffect(() => {
        if (isOpen && nameInputRef.current) {
            nameInputRef.current.focus();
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

        const locationName = data?.locationName || null;
        const currentPage = window.location.href;

        transform((data) => ({
            ...data,
            location_name: locationName,
            page: currentPage,
        }));

        post(appRoutes.callbackRequest.url(), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                handleClose();
                setTimeout(() => {
                    infoModal.open('Заявка отправлена!', 'Спасибо за обращение! Мы свяжемся с вами в ближайшее время.');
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
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 pb-6">
                    <div className="space-y-4">
                        {company?.phone && company?.tel ? (
                            <>
                                <div className="p-3 rounded-lg bg-ts-bg-gray">
                                    <p className="text-base font-semibold text-ts-text-primary">Позвоните нам:</p>
                                    <p className="text-lg font-bold text-ts-text-primary mt-2 flex items-center gap-2">
                                        <Phone className="w-5 h-5 text-ts-brand-blue flex-shrink-0"/>
                                        <a
                                            href={appRoutes.phone(company.tel)}
                                            className="text-ts-brand-blue hover:underline"
                                        >
                                            {company.phone}
                                        </a>
                                    </p>
                                    <p className="text-sm text-ts-text-secondary mt-1">(звонок бесплатный)</p>
                                </div>
                                <p className="text-sm text-ts-text-secondary">
                                    Или заполните форму ниже, и мы свяжемся с вами в ближайшее время.
                                </p>
                            </>
                        ) : (
                            <p className="text-sm text-ts-text-secondary">
                                Заполните форму ниже, и мы свяжемся с вами в ближайшее время.
                            </p>
                        )}
                        <div>
                            <Label htmlFor="callback-name">Ваше имя <span className="text-ts-brand-red">*</span></Label>
                            <div className="relative mt-1.5">
                                <User
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                <input
                                    ref={nameInputRef}
                                    id="callback-name"
                                    type="text"
                                    required
                                    disabled={processing}
                                    value={formData.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                    placeholder="Иван"
                                />
                            </div>
                            <InputError message={errors.name} className="mt-1"/>
                        </div>

                        <div>
                            <Label htmlFor="callback-phone">Номер телефона <span
                                className="text-ts-brand-red">*</span></Label>
                            <div className="relative mt-1.5">
                                <Phone
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none z-10"/>
                                <PhoneInput
                                    id="callback-phone"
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
                            <Label htmlFor="callback-comment">Комментарий</Label>
                            <textarea
                                id="callback-comment"
                                disabled={processing}
                                value={formData.comment}
                                onChange={(e) => setData('comment', e.target.value)}
                                rows={2}
                                className="w-full px-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary resize-none mt-1.5"
                                placeholder="Что вас интересует..."
                            />
                            <InputError message={errors.comment} className="mt-1"/>
                        </div>

                        <div>
                            <div className="flex items-start gap-2">
                                <Checkbox
                                    id="callback-agree-policy"
                                    required
                                    checked={formData.agree_to_processing_policy}
                                    onCheckedChange={(checked) => setData('agree_to_processing_policy', checked as boolean)}
                                    className="mt-0.5 shrink-0 bg-white dark:bg-white border-ts-brand-red data-[state=checked]:bg-white dark:data-[state=checked]:bg-white data-[state=checked]:border-ts-brand-blue data-[state=checked]:text-ts-brand-blue"
                                />
                                <label
                                    htmlFor="callback-agree-policy"
                                    className="text-sm text-ts-text-secondary leading-normal cursor-pointer"
                                >
                                    Я ознакомлен с{' '}
                                    <a href={appRoutes.dataProcessingPolicy()}
                                       className="text-ts-brand-blue hover:underline" target="_blank">
                                        Политикой в отношении обработки персональных данных
                                    </a>
                                    <span className="text-ts-brand-red ml-0.5">*</span>
                                </label>
                            </div>
                            <InputError message={errors.agree_to_processing_policy} className="mt-1"/>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-ts-brand-blue text-white font-medium py-2.5 rounded-lg hover:bg-ts-brand-blue-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? 'Отправка...' : 'Отправить'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
