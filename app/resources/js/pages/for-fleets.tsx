import {Head, Link, usePage} from '@inertiajs/react';
import {
    Truck,
    ShieldCheck,
    Clock,
    Wrench,
    ChevronRight,
    Phone,
    CheckCircle2,
    Users,
} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {useCallbackModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';

const benefits = [
    {
        icon: Truck,
        title: 'Срочная доставка',
        description: 'Доставка по городу в день заказа. В отдалённые регионы — от 1 дня собственным автопарком или через ТК.',
    },
    {
        icon: ShieldCheck,
        title: 'Гарантия на все детали',
        description: 'Официальная гарантия от производителя на все оригинальные запчасти. Гарантийное обслуживание в кратчайшие сроки.',
    },
    {
        icon: Clock,
        title: 'Приоритетное обслуживание',
        description: 'Выделенный менеджер для вашего автопарка. Быстрое согласование заявок и оперативное решение вопросов.',
    },
    {
        icon: Wrench,
        title: 'Помощь в подборе',
        description: 'Поможем подобрать аналоги и оригинальные детали по VIN. Техническая поддержка от профессиональных консультантов.',
    },
];

const steps = [
    {
        title: 'Оставьте заявку',
        description: 'Заполните форму или позвоните. Мы закрепим персонального менеджера.',
    },
    {
        title: 'Согласуйте условия',
        description: 'Обсудим объёмы, график поставок и индивидуальные условия.',
    },
    {
        title: 'Заключите договор',
        description: 'Подготовим договор на обслуживание автопарка.',
    },
    {
        title: 'Получайте запчасти',
        description: 'Оформляйте заказы и получайте детали с приоритетной обработкой.',
    },
];

export default function ForFleets() {
    const {name} = usePage<{name: string}>().props;
    const callbackModal = useCallbackModal();

    return (
        <>
            <Head title="Для автопарков — обслуживание транспорта">
                <meta name="description" content="Обслуживание коммерческого транспорта и автопарков. Срочная доставка запчастей, гарантия на все детали, персональный менеджер, отсрочка платежа до 30 дней." />
                <meta property="og:title" content={`Для автопарков — обслуживание транспорта | ${name}`} />
                <meta property="og:description" content="Обслуживание коммерческого транспорта и автопарков. Срочная доставка запчастей, гарантия на все детали, персональный менеджер, отсрочка платежа до 30 дней." />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={appRoutes.forFleets.url()} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="mx-auto max-w-300">
                        <nav className="flex items-center gap-1.5 py-4 text-sm text-ts-text-secondary">
                            <Link href={appRoutes.home.url()} className="hover:text-ts-brand-blue transition-colors">Главная</Link>
                            <ChevronRight className="w-3.5 h-3.5"/>
                            <span className="text-ts-text-primary font-medium">Для автопарков</span>
                        </nav>

                        {/* Hero */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10 text-white">
                                <h1 className="text-3xl lg:text-4xl font-semibold mb-4">
                                    Обслуживание коммерческого транспорта
                                </h1>
                                <p className="text-white/80 max-w-2xl text-lg">
                                    Комплексное обеспечение запчастями для автопарков любой численности.
                                    Снижаем простои транспорта за счёт быстрой поставки качественных деталей.
                                </p>
                            </div>
                        </section>

                        {/* Benefits */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6">
                                Преимущества для автопарков
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {benefits.map((b) => (
                                    <div key={b.title} className="bg-white rounded-lg p-6 shadow-sm border border-ts-border-input flex gap-4">
                                        <div className="w-12 h-12 rounded-md bg-ts-brand-blue/10 flex items-center justify-center shrink-0">
                                            <b.icon className="w-6 h-6 text-ts-brand-blue"/>
                                        </div>
                                        <div>
                                            <h3 className="text-base font-medium text-ts-text-primary mb-1">{b.title}</h3>
                                            <p className="text-sm text-ts-text-secondary">{b.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* How to start */}
                        <section className="mb-10">
                            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                <h2 className="text-xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                    <Users className="w-6 h-6 text-ts-brand-blue"/>
                                    Как начать обслуживание
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {steps.map((s, i) => (
                                        <div key={s.title}>
                                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-ts-brand-blue text-white text-sm font-semibold mb-3">
                                                {i + 1}
                                            </span>
                                            <h3 className="text-base font-medium text-ts-text-primary mb-1">{s.title}</h3>
                                            <p className="text-sm text-ts-text-secondary">{s.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Terms */}
                        <section className="mb-10">
                            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                <h2 className="text-xl font-semibold text-ts-text-primary mb-5">
                                    Условия обслуживания
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        'Индивидуальные цены в зависимости от объёма',
                                        'Приоритетная обработка заказов',
                                        'Персональный менеджер 24/7',
                                        'Отсрочка платежа до 30 дней',
                                        'Доставка до сервисного центра',
                                        'Полный пакет документов для бухгалтерии',
                                    ].map((item) => (
                                        <div key={item} className="flex items-start gap-2 text-sm text-ts-text-primary">
                                            <CheckCircle2 className="w-4 h-4 text-ts-brand-blue shrink-0 mt-0.5"/>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* CTA */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10 text-white text-center">
                                <h2 className="text-2xl font-semibold mb-3">
                                    Обслужите свой автопарк
                                </h2>
                                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                                    Оставьте заявку — мы предложим оптимальные условия для вашего автопарка
                                </p>
                                <button
                                    onClick={() => callbackModal.open()}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-ts-brand-blue rounded-md font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                                >
                                    <Phone className="w-4 h-4"/>
                                    Стать партнёром
                                </button>
                            </div>
                        </section>
                    </div>
                </main>

                <Footer/>
            </div>
        </>
    );
}
