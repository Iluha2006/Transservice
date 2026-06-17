import {Head, Link, usePage} from '@inertiajs/react';
import {
    ShoppingBag,
    Percent,
    Package,
    Truck,
    Headphones,
    ChevronRight,
    Phone,
    CheckCircle2,
} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {useCallbackModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';

const benefits = [
    {
        icon: Percent,
        title: 'Специальные цены',
        description: 'Оптовые скидки от 5% до 25% в зависимости от объёма заказа. Для постоянных клиентов — индивидуальные условия.',
    },
    {
        icon: Package,
        title: 'Широкий ассортимент',
        description: 'Более 5 000 наименований в наличии. Доступ к каталогу с актуальными ценами и остатками в режиме реального времени.',
    },
    {
        icon: Truck,
        title: 'Удобная доставка',
        description: 'Доставка по всей России. Минимальная сумма заказа — 5 000 ₽. Бесплатная доставка при заказе от 30 000 ₽.',
    },
    {
        icon: Headphones,
        title: 'Персональный менеджер',
        description: 'Закреплённый менеджер помогает с подбором запчастей, отслеживанием заказов и решением любых вопросов.',
    },
];

const steps = [
    {
        title: 'Оставьте заявку',
        description: 'Заполните форму на сайте или позвоните нам. Мы свяжемся с вами в течение часа.',
    },
    {
        title: 'Заключите договор',
        description: 'Мы подготовим договор поставки с вашими индивидуальными условиями.',
    },
    {
        title: 'Получите доступ',
        description: 'После подписания договора вы получите доступ к личному кабинету и оптовому каталогу.',
    },
    {
        title: 'Начинайте работать',
        description: 'Оформляйте заказы онлайн, отслеживайте статус и получайте закрывающие документы.',
    },
];

export default function ForShops() {
    const {name} = usePage<{name: string}>().props;
    const callbackModal = useCallbackModal();

    return (
        <>
            <Head title="Для магазинов — оптовые поставки">
                <meta name="description" content="Оптовые поставки автозапчастей для магазинов. Скидки до 25%, широкий ассортимент 5 000+ позиций, доставка по России, персональный менеджер. Работаем с ИП и юрлицами." />
                <meta property="og:title" content={`Для магазинов — оптовые поставки автозапчастей | ${name}`} />
                <meta property="og:description" content="Оптовые поставки автозапчастей для магазинов. Скидки до 25%, ассортимент 5 000+ позиций, доставка по России, персональный менеджер." />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={appRoutes.forShops.url()} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="mx-auto max-w-300">
                        <nav className="flex items-center gap-1.5 py-4 text-sm text-ts-text-secondary">
                            <Link href="/" className="hover:text-ts-brand-blue transition-colors">Главная</Link>
                            <ChevronRight className="w-3.5 h-3.5"/>
                            <span className="text-ts-text-primary font-medium">Для магазинов</span>
                        </nav>

                        {/* Hero */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10 text-white">
                                <h1 className="text-3xl lg:text-4xl font-semibold mb-4">
                                    Оптовые поставки автозапчастей для вашего магазина
                                </h1>
                                <p className="text-white/80 max-w-2xl text-lg">
                                    Стабильные поставки, конкурентные цены и полный пакет закрывающих документов.
                                    Работаем с ИП и юридическими лицами по всей России.
                                </p>
                            </div>
                        </section>

                        {/* Benefits */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6">
                                Почему выбирают нас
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
                                    <ShoppingBag className="w-6 h-6 text-ts-brand-blue"/>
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
                                    Условия сотрудничества
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        'Минимальная сумма заказа — 5 000 ₽',
                                        'Отсрочка платежа для постоянных клиентов',
                                        'Электронный документооборот (ЭДО)',
                                        'Еженедельная рассылка новинок и спецпредложений',
                                        'Закрывающие документы в течение 3 дней',
                                        'Бесплатный доступ к онлайн-каталогу',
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
                                    Готовы начать?
                                </h2>
                                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                                    Оставьте заявку — мы свяжемся с вами и подготовим индивидуальное коммерческое предложение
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
