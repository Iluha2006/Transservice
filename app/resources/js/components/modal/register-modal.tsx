import {useForm} from '@inertiajs/react';
import {X, Mail, User, Phone, UserPlus} from 'lucide-react';
import {useRef, useEffect} from 'react';
import type {SyntheticEvent} from 'react';
import InputError from '@/components/input-error';
import PhoneInput from '@/components/phone-input';
import {Checkbox} from '@/components/ui/checkbox';
import {Label} from '@/components/ui/label';
import {useInfoModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';

interface RegisterModalProps {
    title?: string;
    isOpen: boolean;
    onClose: (user?: any) => void;
    onSwitchToAuth?: () => void;
}

export function RegisterModal({title = 'Регистрация', isOpen, onClose, onSwitchToAuth}: RegisterModalProps) {
    const infoModal = useInfoModal();
    const modalRef = useRef<HTMLDivElement>(null);
    const nameInputRef = useRef<HTMLInputElement>(null);
    const submittedRef = useRef(false);

    const {data: formData, setData, post, processing, errors, reset, clearErrors} = useForm({
        name: '',
        lastname: '',
        patronymic: '',
        email: '',
        phone: '',
        agree_to_terms: false,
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

        post(appRoutes.register.url(), {
            preserveScroll: true,
            onSuccess: () => {
                handleClose();
                setTimeout(() => {
                    infoModal.open('Заявка принята!', 'Спасибо за регистрацию! Ваша заявка отправлена на проверку. После подтверждения вы получите уведомление на указанный email.');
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
            <div ref={modalRef}
                 className="bg-white rounded-xl shadow-ts-lg w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col relative animate-in fade-in zoom-in duration-200">
                <button onClick={handleClose}
                        className="absolute top-4 right-4 z-10 text-ts-text-secondary hover:text-ts-text-primary transition-colors"
                        aria-label="Закрыть">
                    <X className="w-5 h-5"/>
                </button>

                <div className="flex-shrink-0 px-6 pt-6 pb-4">
                    <div className="w-12 h-12 bg-ts-brand-blue/10 rounded-full flex items-center justify-center mb-3">
                        <UserPlus className="w-6 h-6 text-ts-brand-blue"/>
                    </div>
                    <h2 className="text-xl font-bold text-ts-text-primary pr-8">{title}</h2>
                    <p className="text-sm text-ts-text-secondary mt-1">Создайте аккаунт для доступа к личному
                        кабинету</p>
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 pb-6">
                    <div className="space-y-3.5">
                        <div>
                            <Label htmlFor="register-name">Имя <span className="text-ts-brand-red">*</span></Label>
                            <div className="relative mt-1.5">
                                <User
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                <input
                                    ref={nameInputRef}
                                    id="register-name"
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
                            <Label htmlFor="register-lastname">Фамилия</Label>
                            <div className="relative mt-1.5">
                                <User
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                <input
                                    id="register-lastname"
                                    type="text"
                                    disabled={processing}
                                    value={formData.lastname}
                                    onChange={(e) => setData('lastname', e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                    placeholder="Иванов"
                                />
                            </div>
                            <InputError message={errors.lastname} className="mt-1"/>
                        </div>

                        <div>
                            <Label htmlFor="register-patronymic">Отчество</Label>
                            <div className="relative mt-1.5">
                                <User
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                <input
                                    id="register-patronymic"
                                    type="text"
                                    disabled={processing}
                                    value={formData.patronymic}
                                    onChange={(e) => setData('patronymic', e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                    placeholder="Иванович"
                                />
                            </div>
                            <InputError message={errors.patronymic} className="mt-1"/>
                        </div>

                        <div>
                            <Label htmlFor="register-email">Email <span
                                className="text-ts-brand-red">*</span></Label>
                            <div className="relative mt-1.5">
                                <Mail
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                <input
                                    id="register-email"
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
                            <Label htmlFor="register-phone">Телефон <span className="text-ts-brand-red">*</span></Label>
                            <div className="relative mt-1.5">
                                <Phone
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none z-10"/>
                                <PhoneInput
                                    id="register-phone"
                                    value={formData.phone}
                                    disabled={processing}
                                    onChange={(value) => setData('phone', value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                />
                            </div>
                            <InputError message={errors.phone} className="mt-1"/>
                        </div>

                        <div>
                            <div className="flex items-start gap-2">
                                <Checkbox
                                    id="register-agree"
                                    required
                                    checked={formData.agree_to_terms}
                                    onCheckedChange={(checked) => setData('agree_to_terms', checked as boolean)}
                                    className="mt-0.5 shrink-0 bg-white dark:bg-white border-ts-brand-red data-[state=checked]:bg-white dark:data-[state=checked]:bg-white data-[state=checked]:border-ts-brand-blue data-[state=checked]:text-ts-brand-blue"
                                />
                                <label
                                    htmlFor="register-agree"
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
                            <InputError message={errors.agree_to_terms} className="mt-1"/>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-ts-brand-blue text-white font-medium py-2.5 rounded-lg hover:bg-ts-brand-blue-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? 'Регистрация...' : 'Зарегистрироваться'}
                        </button>

                        {onSwitchToAuth && (
                            <p className="text-sm text-center text-ts-text-secondary">
                                Уже есть аккаунт?{' '}
                                <button
                                    type="button"
                                    onClick={onSwitchToAuth}
                                    className="text-ts-brand-blue hover:underline font-medium"
                                >
                                    Войти
                                </button>
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
