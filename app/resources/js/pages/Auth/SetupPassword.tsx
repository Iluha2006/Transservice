import {Head, useForm, usePage} from '@inertiajs/react';
import type React from 'react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {appRoutes} from '@/lib/app-routes';

interface Props {
    email: string;
}

export default function SetupPassword({email}: Props) {
    const {name} = usePage<{name: string}>().props;
    const {data, setData, post, processing, errors} = useForm({
        email: email,
        password: '',
        password_confirmation: '',
    });
    const submit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        post(appRoutes.passwordSetup.store.url());
    };

    return (
        <>
            <Head title="Установка пароля">
                <meta name="robots" content="noindex, follow"/>
                <meta name="description" content={`Установка пароля для входа в личный кабинет ${name}.`}/>
                <meta property="og:title" content={`Установка пароля — ${name}`}/>
                <meta property="og:description" content={`Завершите регистрацию в оптовом гипермаркете автозапчастей ${name}. Установите пароль для входа в личный кабинет.`}/>
                <meta property="og:type" content="website"/>
            </Head>

            <div className="min-h-screen flex flex-col bg-ts-bg-gray">
                <Header/>

                <main className="flex-1 flex items-center justify-center px-4">
                <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-md">
                    <h1 className="text-xl font-semibold text-ts-text-primary mb-1">
                        Установка пароля
                    </h1>
                    <p className="text-sm text-ts-text-secondary mb-6">
                        Ваш аккаунт активирован. Придумайте пароль для входа.
                    </p>

                    <form onSubmit={submit} className="space-y-4">
                        <input type="hidden" name="email" value={data.email}/>

                        <div>
                            <label htmlFor="password"
                                   className="block text-sm font-medium text-ts-text-primary mb-1.5">
                                Пароль
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                required
                                minLength={8}
                                className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 transition-shadow"
                                placeholder="Минимум 8 символов"
                            />
                            {errors.password && (
                                <p className="mt-1 text-sm text-ts-brand-red font-medium">{errors.password}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password_confirmation"
                                   className="block text-sm font-medium text-ts-text-primary mb-1.5">
                                Подтверждение пароля
                            </label>
                            <input
                                id="password_confirmation"
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                required
                                minLength={8}
                                className="w-full px-3.5 py-2.5 text-sm border border-ts-border-input rounded-md focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 transition-shadow"
                                placeholder="Повторите пароль"
                            />
                            {errors.password_confirmation && (
                                <p className="mt-1 text-sm text-ts-brand-red font-medium">{errors.password_confirmation}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2.5 px-4 bg-ts-brand-blue text-white text-sm font-medium rounded-md hover:bg-ts-brand-blue-hover focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? 'Установка...' : 'Установить пароль'}
                        </button>
                    </form>
                </div>
            </main>

                <Footer/>
            </div>
        </>
    );
}
