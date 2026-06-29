import {Head, Link, usePage} from '@inertiajs/react';
import {
    Warehouse,
    BarChart3,
    ShieldCheck,
    TrendingUp,
    ChevronRight,
    Phone,
    CheckCircle2,
    Handshake,
} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {useCallbackModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';

const benefits = [
    {
        icon: Warehouse,
        title: 'Складское хранение',
        description: 'Разместите товары на нашем складе площадью 5 000 м². Система учёта и бережное хранение вашей продукции.',
    },
    {
        icon: BarChart3,
        title: 'Доступ к рынку сбыта',
        description: 'Ваши товары увидят сотни клиентов по всей России — от розничных магазинов до крупных автопарков.',
    },
    {
        icon: ShieldCheck,
        title: 'Контроль качества',
        description: 'Каждая партия проходит входной контроль. Мы гарантируем сохранность и правильные условия хранения.',
    },
    {
        icon: TrendingUp,
        title: 'Регулярные отчёты',
        description: 'Еженедельная отчётность по остаткам, продажам и оборачиваемости вашего товара в личном кабинете.',
    },
];

const steps = [
    {
        title: 'Оставьте заявку',
        description: 'Расскажите о вашем товаре и условиях сотрудничества.',
    },
    {
        title: 'Согласуйте условия',
        description: 'Обсудим комиссию, условия хранения и логистику.',
    },
    {
        title: 'Поставьте товар',
        description: 'Доставьте товар на наш склад. Мы примем и разместим его.',
    },
    {
        title: 'Получайте прибыль',
        description: 'Мы продаём, вы получаете отчёты и выплаты по графику.',
    },
];

export default function ForSuppliers() {
    const {name} = usePage<{name: string}>().props;
    const callbackModal = useCallbackModal();

    return (
        <>
            <Head title="Для поставщиков — размещение товаров">
                <meta name="description" content={`Размещение товаров на складе ${name}. Хранение 5 000 м², доступ к базе клиентов по всей России, еженедельные отчёты, продвижение в каталоге.`} />
                <meta property="og:title" content={`Для поставщиков — размещение товаров | ${name}`} />
                <meta property="og:description" content={`Размещение товаров на складе ${name}. Хранение 5 000 м², доступ к базе клиентов по всей России, еженедельные отчёты, продвижение в каталоге.`} />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={appRoutes.forSuppliers.url()} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="mx-auto max-w-300">
                        <nav className="flex items-center gap-1.5 py-4 text-sm text-ts-text-secondary">
                            <Link href={appRoutes.home.url()} className="hover:text-ts-brand-blue transition-colors">Главная</Link>
                            <ChevronRight className="w-3.5 h-3.5"/>
                            <span className="text-ts-text-primary font-medium">Для поставщиков</span>
                        </nav>

                        {/* Hero */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10 text-white">
                                <h1 className="text-3xl lg:text-4xl font-semibold mb-4">
                                    Размещение товаров на нашем складе
                                </h1>
                                <p className="text-white/80 max-w-2xl text-lg">
                                    Предложите свою продукцию нашей клиентской базе. Хранение, продажи и логистика —
                                    берём на себя. Вы получаете стабильный канал сбыта.
                                </p>
                            </div>
                        </section>

                        {/* Benefits */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6">
                                Почему стоит работать с нами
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
                                    <Handshake className="w-6 h-6 text-ts-brand-blue"/>
                                    Как начать сотрудничество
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
                                    Условия размещения
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        'Ответственное хранение с договором',
                                        'Фотосъёмка и описание товара за наш счёт',
                                        'Подключение к электронному документообороту',
                                        'Продвижение товаров в каталоге',
                                        'Еженедельные отчёты о продажах',
                                        'Выплаты по факту реализации',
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
                                    Предложите свою продукцию
                                </h2>
                                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                                    Оставьте заявку — мы рассмотрим ваше предложение и свяжемся для обсуждения условий
                                </p>
                                <button
                                    onClick={() => callbackModal.open()}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-ts-brand-blue rounded-md font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                                >
                                    <Phone className="w-4 h-4"/>
                                    Стать поставщиком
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
