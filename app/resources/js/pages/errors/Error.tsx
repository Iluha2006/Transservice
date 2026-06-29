import {Head, Link, usePage} from '@inertiajs/react';
import {ArrowLeft, Home, RefreshCw} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {Button} from '@/components/ui/button';
import {appRoutes} from '@/lib/app-routes';

interface Props {
    status: number;
}

interface ErrorConfig {
    code: string;
    title: string;
    message: string;
    hint?: string;
    action?: string;
}

const configs: Record<number, ErrorConfig> = {
    403: {
        code: '403',
        title: 'Доступ запрещён',
        message: 'У вашего аккаунта нет прав для просмотра этой страницы.',
        hint: 'Попробуйте войти в другой аккаунт или обратитесь к администратору.',
    },
    404: {
        code: '404',
        title: 'Страница не найдена',
        message: 'Запрашиваемая страница не существует или была перемещена.',
        hint: 'Проверьте адрес в строке или вернитесь на главную.',
    },
    419: {
        code: '419',
        title: 'Время истекло',
        message: 'Ваша сессия завершилась из-за длительного бездействия.',
        hint: 'Обновите страницу — мы всё восстановим.',
    },
    429: {
        code: '429',
        title: 'Слишком много запросов',
        message: 'Вы превысили лимит запросов. Подождите немного и повторите.',
        hint: 'Обычно помогает пауза в 30–60 секунд.',
    },
    500: {
        code: '500',
        title: 'Внутренняя ошибка сервера',
        message: 'На сервере произошла ошибка. Наша команда уже в курсе и устраняет проблему.',
        action: 'Попробовать ещё раз',
    },
    503: {
        code: '503',
        title: 'Сервис недоступен',
        message: 'Ведутся технические работы. Мы стараемся закончить как можно быстрее.',
        action: 'Обновить страницу',
    },
};

const defaultConfig: ErrorConfig = {
    code: '---',
    title: 'Неизвестная ошибка',
    message: 'Произошло что-то неожиданное. Мы уже разбираемся.',
    hint: 'Попробуйте вернуться на главную.',
};

export default function ErrorPage({status}: Props) {
    const is5xx = status >= 500;
    const config = configs[status] ?? defaultConfig;
    const {name} = usePage<{name: string}>().props;

    return (
        <>
            <Head title={`${status} — ${config.title}`}>
                <meta name="robots" content="noindex, follow"/>
                <meta name="description" content={`${config.title} — ${config.message} ${config.hint ?? ''}`.trim()}/>
                <meta property="og:title" content={`${status} — ${config.title} — ${name}`}/>
                <meta property="og:description" content={config.message}/>
                <meta property="og:type" content="website"/>
            </Head>
            <div className="min-h-screen flex flex-col bg-ts-bg-gray">
                <Header/>

                <main className="flex-1 flex items-center justify-center px-4 py-24 md:py-32">
                    <div className="text-center max-w-lg mx-auto">
                        <p className={`text-sm font-semibold tracking-[0.15em] mb-3 ${is5xx ? 'text-ts-brand-red' : 'text-ts-brand-blue'}`}>
                            {is5xx ? 'ОШИБКА СЕРВЕРА' : 'ОШИБКА'}
                        </p>

                        <p className="text-7xl md:text-8xl font-bold leading-none mb-3 text-ts-text-primary">
                            {config.code}
                        </p>

                        <h1 className="text-2xl md:text-3xl font-bold mb-4 text-ts-text-primary">
                            {config.title}
                        </h1>

                        <p className="text-base leading-relaxed mb-3 text-ts-text-secondary">
                            {config.message}
                        </p>

                        {config.hint && (
                            <p className="text-sm leading-relaxed mb-10 text-ts-text-footer">
                                {config.hint}
                            </p>
                        )}

                        <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
                            {!is5xx ? (
                                <>
                                    <Button variant="default" size="lg"
                                            className="w-full sm:w-auto cursor-pointer h-11 px-7"
                                            onClick={() => window.history.back()}>
                                        <ArrowLeft className="w-4 h-4"/>
                                        Назад
                                    </Button>
                                    <Button variant="outline" size="lg"
                                            className="w-full sm:w-auto cursor-pointer h-11 px-7" asChild>
                                        <Link href={appRoutes.home.url()}>
                                            <Home className="w-4 h-4"/>
                                            На главную
                                        </Link>
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button variant="destructive" size="lg"
                                            className="w-full sm:w-auto cursor-pointer h-11 px-7"
                                            onClick={() => window.location.reload()}>
                                        <RefreshCw className="w-4 h-4"/>
                                        {config.action}
                                    </Button>
                                    <Button variant="outline" size="lg"
                                            className="w-full sm:w-auto cursor-pointer h-11 px-7" asChild>
                                        <Link href={appRoutes.home.url()}>
                                            <Home className="w-4 h-4"/>
                                            На главную
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </main>

                <Footer/>
            </div>
        </>
    );
}
