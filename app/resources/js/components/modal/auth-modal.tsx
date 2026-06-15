import {useForm } from '@inertiajs/react';
import type {PageProps} from '@inertiajs/react';
import {X, Mail, Lock, Eye, EyeOff, LogIn} from 'lucide-react';
import {useRef, useState, useEffect} from 'react';
import type {SyntheticEvent} from 'react';
import InputError from '@/components/input-error';
import {Label} from '@/components/ui/label';
import {appRoutes} from '@/lib/app-routes';
import type {Auth} from '@/types/auth';

interface AuthModalProps {
    title?: string;
    data?: {
        canLogin?: boolean;
        canRegister?: boolean;
    };
    isOpen: boolean;
    onClose: (user?: any) => void;
    onSwitchToRegister?: () => void;
}

export function AuthModal(
    {
        title = 'Вход в аккаунт',
        data,
        isOpen,
        onClose,
        onSwitchToRegister,
    }: AuthModalProps
) {
    const canLogin = data?.canLogin;
    const [showPassword, setShowPassword] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);
    const emailInputRef = useRef<HTMLInputElement>(null);

    const {data: formData, setData, post, processing, errors, reset, clearErrors} = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        if (isOpen && emailInputRef.current) {
            emailInputRef.current.focus();
        }
    }, [isOpen]);

    const handleClose = () => {
        reset();
        clearErrors();
        setShowPassword(false);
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

        post(appRoutes.login.url(), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: (page) => {
                const pageProps = page.props as PageProps<{auth: Auth}>;
                const user = pageProps.auth?.user;
                reset();
                clearErrors();
                setShowPassword(false);
                onClose(user);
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
                className="bg-white rounded-xl shadow-ts-lg w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col relative animate-in fade-in zoom-in duration-200"
            >
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 z-10 text-ts-text-secondary hover:text-ts-text-primary transition-colors"
                    aria-label="Закрыть"
                >
                    <X className="w-5 h-5"/>
                </button>

                <div className="flex-shrink-0 px-6 pt-6 pb-4">
                    <div className="w-12 h-12 bg-ts-brand-blue/10 rounded-full flex items-center justify-center mb-3">
                        <LogIn className="w-6 h-6 text-ts-brand-blue"/>
                    </div>
                    <h2 className="text-xl font-bold text-ts-text-primary pr-8">{title}</h2>
                    <p className="text-sm text-ts-text-secondary mt-1">
                        Войдите в свой аккаунт для доступа к личному кабинету
                    </p>
                </div>

                {canLogin ? (
                    <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 pb-6">
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="auth-email">Email</Label>
                                <div className="relative mt-1.5">
                                    <Mail
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                    <input
                                        ref={emailInputRef}
                                        id="auth-email"
                                        type="email"
                                        required
                                        disabled={processing}
                                        value={formData.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                        placeholder="example@mail.ru"
                                    />
                                </div>
                                <InputError message={errors.email} className="mt-1"/>
                            </div>

                            <div>
                                <Label htmlFor="auth-password">Пароль</Label>
                                <div className="relative mt-1.5">
                                    <Lock
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                                    <input
                                        id="auth-password"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        disabled={processing}
                                        value={formData.password}
                                        onChange={e => setData('password', e.target.value)}
                                        className="w-full pl-10 pr-10 py-2.5 bg-white border border-ts-border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent disabled:opacity-50 text-ts-text-primary"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ts-text-secondary hover:text-ts-text-primary transition-colors"
                                        tabIndex={-1}
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                                    </button>
                                </div>
                                <InputError message={errors.password} className="mt-1"/>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-ts-brand-blue text-white font-medium py-2.5 rounded-lg hover:bg-ts-brand-blue-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Вход...' : 'Войти'}
                            </button>

                            {onSwitchToRegister && (
                                <p className="text-sm text-center text-ts-text-secondary">
                                    Нет аккаунта?{' '}
                                    <button
                                        type="button"
                                        onClick={onSwitchToRegister}
                                        className="text-ts-brand-blue hover:underline font-medium"
                                    >
                                        Зарегистрироваться
                                    </button>
                                </p>
                            )}
                        </div>
                    </form>
                ) : (
                    <div className="flex-1 overflow-y-auto px-6 pb-6 text-center text-ts-text-secondary">
                        <p>Вход в аккаунт временно недоступен.</p>
                        <p className="mt-2">Пожалуйста, попробуйте позже.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
