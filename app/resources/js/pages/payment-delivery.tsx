import {Head, Link, usePage} from '@inertiajs/react';
import {
    CreditCard,
    Building2,
    Banknote,
    Truck,
    Store,
    Package,
    Ship,
    Clock,
    ChevronRight,
    Phone,
    CheckCircle2,
} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {useCallbackModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';

const paymentMethods = [
    {
        icon: CreditCard,
        title: 'Онлайн-оплата банковской картой',
        description:
            'Оплата банковскими картами Visa, Mastercard, МИР через защищённый платёжный шлюз. Деньги списываются после подтверждения заказа.',
        features: ['Visa, Mastercard, МИР', 'Мгновенное подтверждение', 'Без комиссии'],
    },
    {
        icon: Building2,
        title: 'Безналичный расчёт для юр.лиц',
        description:
            'Выставление счёта на оплату с указанием всех реквизитов. Оплата по факту получения счёта в течение 3 рабочих дней.',
        features: ['Счёт на e-mail', 'Работа с НДС', 'Закрывающие документы'],
    },
    {
        icon: Banknote,
        title: 'Наличный расчёт',
        description:
            'Оплата наличными при самовывозе из пунктов выдачи или при получении заказа курьером.',
        features: ['При самовывозе', 'Курьеру при получении', 'Чек предоставляется'],
    },
];

const deliveryMethods = [
    {
        icon: Truck,
        title: 'Курьерская доставка',
        description:
            'Доставка заказа курьером до двери. Доставка осуществляется в рабочие дни с 9:00 до 19:00.',
        features: ['По городу — 1–2 дня', 'По области — до 3 дней', 'Бесплатно от 5 000 ₽'],
    },
    {
        icon: Store,
        title: 'Самовывоз из пункта выдачи',
        description:
            'Забрать заказ можно в одном из наших пунктов выдачи. Адреса и режим работы указаны на странице контактов.',
        features: ['Более 10 пунктов', 'Без предоплаты', 'Удобное расположение'],
    },
    {
        icon: Package,
        title: 'Транспортная компания',
        description:
            'Отправка заказа через транспортную компанию (Деловые Линии, ПЭК, Байкал-Сервис и др.) по всей России.',
        features: ['Доставка до терминала ТК', 'Отслеживание груза', 'Страхование'],
    },
    {
        icon: Ship,
        title: 'Почта России',
        description:
            'Отправка заказов Почтой России в отдалённые регионы. Сроки доставки зависят от удалённости населённого пункта.',
        features: ['По всей России', 'Доступные тарифы', 'Наложенный платёж'],
    },
];

const faqItems = [
    {
        q: 'Какие сроки доставки?',
        a: 'Срок доставки зависит от наличия товара на складе и выбранного способа доставки. По городу — 1–2 рабочих дня, по России — от 3 до 14 рабочих дней в зависимости от удалённости региона.',
    },
    {
        q: 'Как отследить мой заказ?',
        a: 'После отправки заказа вы получите трек-номер на e-mail и в личный кабинет. С ним можно отследить посылку на сайте транспортной компании или Почты России.',
    },
    {
        q: 'Можно ли изменить способ доставки после оформления?',
        a: 'Да, до момента передачи заказа в службу доставки вы можете изменить способ доставки, обратившись к вашему менеджеру или через личный кабинет.',
    },
    {
        q: 'Когда нужно оплатить заказ?',
        a: 'Для юридических лиц — после выставления счёта. Для физических лиц — при получении заказа или онлайн при оформлении. Предоплата не требуется для самовывоза.',
    },
];

export default function PaymentDelivery() {
    const {name} = usePage<{name: string}>().props;
    const callbackModal = useCallbackModal();

    return (
        <>
            <Head title="Оплата и доставка">
                <meta name="description" content={`Условия оплаты и доставки автозапчастей ${name}. Онлайн-оплата картой, безналичный расчёт, наличные. Курьерская доставка, самовывоз, ТК, Почта России.`} />
                <meta property="og:title" content={`Оплата и доставка — ${name}`} />
                <meta property="og:description" content={`Условия оплаты и доставки автозапчастей ${name}. Онлайн-оплата картой, безналичный расчёт, наличные. Курьерская доставка, самовывоз, ТК, Почта России.`} />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            {
                                '@type': 'Question',
                                name: 'Какие способы оплаты вы принимаете?',
                                acceptedAnswer: {
                                    '@type': 'Answer',
                                    text: 'Мы принимаем онлайн-оплату банковскими картами (Visa, Mastercard, МИР), безналичный расчёт для юридических лиц и оплату наличными при самовывозе.',
                                },
                            },
                            {
                                '@type': 'Question',
                                name: 'Какие способы доставки доступны?',
                                acceptedAnswer: {
                                    '@type': 'Answer',
                                    text: 'Доставка осуществляется курьерской службой по всей России, самовывоз из пункта выдачи, транспортными компаниями и срочная доставка по городу.',
                                },
                            },
                        ],
                    }),
                }}/>
                <link rel="canonical" href={appRoutes.paymentDelivery.url()} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="mx-auto max-w-300">
                        {/* Breadcrumbs */}
                        <nav className="flex items-center gap-1.5 py-4 text-sm text-ts-text-secondary">
                            <Link href={appRoutes.home.url()} className="hover:text-ts-brand-blue transition-colors">Главная</Link>
                            <ChevronRight className="w-3.5 h-3.5"/>
                            <span className="text-ts-text-primary font-medium">Оплата и доставка</span>
                        </nav>

                        {/* Title */}
                        <h1 className="text-3xl lg:text-4xl font-semibold text-ts-text-primary mb-10">
                            Оплата и доставка
                        </h1>

                        {/* Payment methods */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                <CreditCard className="w-6 h-6 text-ts-brand-blue"/>
                                Способы оплаты
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {paymentMethods.map((method) => (
                                    <div
                                        key={method.title}
                                        className="bg-white rounded-lg p-6 shadow-sm border border-ts-border-input flex flex-col"
                                    >
                                        <div className="w-12 h-12 rounded-md bg-ts-brand-blue/10 flex items-center justify-center mb-4 shrink-0">
                                            <method.icon className="w-6 h-6 text-ts-brand-blue"/>
                                        </div>
                                        <h3 className="text-lg font-medium text-ts-text-primary mb-2">
                                            {method.title}
                                        </h3>
                                        <p className="text-sm text-ts-text-secondary mb-4 flex-1">
                                            {method.description}
                                        </p>
                                        <ul className="space-y-1.5">
                                            {method.features.map((f) => (
                                                <li key={f} className="flex items-start gap-2 text-sm text-ts-text-primary">
                                                    <CheckCircle2 className="w-4 h-4 text-ts-brand-blue shrink-0 mt-0.5"/>
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Delivery methods */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                <Truck className="w-6 h-6 text-ts-brand-blue"/>
                                Способы доставки
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {deliveryMethods.map((method) => (
                                    <div
                                        key={method.title}
                                        className="bg-white rounded-lg p-6 shadow-sm border border-ts-border-input flex flex-col"
                                    >
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-12 h-12 rounded-md bg-ts-brand-blue/10 flex items-center justify-center shrink-0">
                                                <method.icon className="w-6 h-6 text-ts-brand-blue"/>
                                            </div>
                                            <h3 className="text-lg font-medium text-ts-text-primary">
                                                {method.title}
                                            </h3>
                                        </div>
                                        <p className="text-sm text-ts-text-secondary mb-4 flex-1">
                                            {method.description}
                                        </p>
                                        <ul className="space-y-1.5">
                                            {method.features.map((f) => (
                                                <li key={f} className="flex items-start gap-2 text-sm text-ts-text-primary">
                                                    <CheckCircle2 className="w-4 h-4 text-ts-brand-blue shrink-0 mt-0.5"/>
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* FAQs */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                <Clock className="w-6 h-6 text-ts-brand-blue"/>
                                Часто задаваемые вопросы
                            </h2>
                            <div className="bg-white rounded-lg shadow-sm border border-ts-border-input divide-y divide-ts-border-input">
                                {faqItems.map((item) => (
                                    <details key={item.q} className="group open:bg-ts-bg-gray/50 transition-colors">
                                        <summary className="flex items-center justify-between px-6 py-5 text-sm font-medium text-ts-text-primary cursor-pointer hover:text-ts-brand-blue transition-colors list-none">
                                            {item.q}
                                            <ChevronRight className="w-4 h-4 text-ts-text-secondary group-open:rotate-90 transition-transform shrink-0"/>
                                        </summary>
                                        <div className="px-6 pb-5 text-sm text-ts-text-secondary leading-relaxed">
                                            {item.a}
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </section>

                        {/* Callback CTA */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10 text-white text-center">
                                <h2 className="text-2xl font-semibold mb-3">
                                    Остались вопросы?
                                </h2>
                                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                                    Свяжитесь с нашим менеджером — он подробно расскажет об условиях оплаты и доставки вашего заказа
                                </p>
                                <button
                                    onClick={() => callbackModal.open()}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-ts-brand-blue rounded-md font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                                >
                                    <Phone className="w-4 h-4"/>
                                    Заказать звонок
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
