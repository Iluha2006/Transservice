import {Head, Link, usePage} from '@inertiajs/react';
import {
    ShieldCheck,
    RotateCcw,
    FileText,
    ClipboardCheck,
    Package,
    Phone,
    ChevronRight,
    CheckCircle2,
    XCircle,
    ArrowRight,
} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {useCallbackModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';

const warrantyItems = [
    {
        icon: ShieldCheck,
        title: 'Гарантия на оригинальные запчасти',
        description:
            'На все оригинальные запчасти распространяется гарантия производителя. Срок гарантии указывается в товарной накладной и зависит от типа детали.',
        features: ['Оригинальные детали — гарантия 12 месяцев', 'Сертифицированная продукция', 'Подменный фонд на время ремонта'],
    },
    {
        icon: FileText,
        title: 'Гарантийные обязательства',
        description:
            'Гарантия распространяется на дефекты производства и скрытые недостатки, возникшие по вине производителя.',
        features: ['Дефекты производства', 'Скрытые недостатки', 'Несоответствие заявленным характеристикам'],
    },
    {
        icon: XCircle,
        title: 'Что не подлежит гарантии',
        description:
            'Гарантия не распространяется на детали с механическими повреждениями, установленные с нарушением технологии или с истекшим сроком хранения.',
        features: ['Механические повреждения', 'Неправильная установка', 'Естественный износ'],
    },
];

const returnSteps = [
    {
        icon: ClipboardCheck,
        title: 'Оформите заявление',
        description:
            'Составьте заявление на возврат или обмен. Укажите причину, дату покупки и контактные данные. Бланк можно скачать в личном кабинете.',
    },
    {
        icon: Package,
        title: 'Подготовьте товар',
        description:
            'Товар должен быть в полной комплектации, с сохранением товарного вида, упаковки, пломб и фабричных ярлыков.',
    },
    {
        icon: RotateCcw,
        title: 'Передайте нам',
        description:
            'Передайте товар и заявление в пункт выдачи или отправьте транспортной компанией. Мы проверим состояние и примем решение.',
    },
    {
        icon: CheckCircle2,
        title: 'Получите возврат',
        description:
            'После проверки мы вернём деньги в течение 10 рабочих дней тем же способом, которым была произведена оплата.',
    },
];

const faqItems = [
    {
        q: 'В течение какого срока можно вернуть товар?',
        a: 'Возврат товара надлежащего качества возможен в течение 14 дней с момента получения. Для товаров с гарантийным случаем — в течение всего гарантийного срока.',
    },
    {
        q: 'Кто оплачивает обратную доставку?',
        a: 'При возврате товара надлежащего качества — возврат оплачивается покупателем. При гарантийном случае — обратную доставку оплачивает продавец.',
    },
    {
        q: 'Как быстро вернутся деньги?',
        a: 'Возврат денежных средств осуществляется в течение 10 рабочих дней после получения и проверки товара. Срок может быть увеличен в зависимости от банка-эмитента.',
    },
    {
        q: 'Можно ли обменять деталь на другую?',
        a: 'Да, вы можете обменять товар на аналогичный или другую позицию с перерасчётом стоимости. Обмен оформляется в течение 14 дней с момента покупки.',
    },
];

export default function WarrantyReturns() {
    const {name} = usePage<{name: string}>().props;
    const callbackModal = useCallbackModal();

    return (
        <>
            <Head title="Гарантия и возврат">
                <meta name="description" content={`Гарантийные условия и порядок возврата автозапчастей ${name}. Гарантия 12 месяцев на оригинальные детали, возврат в течение 14 дней. Часто задаваемые вопросы.`} />
                <meta property="og:title" content={`Гарантия и возврат — ${name}`} />
                <meta property="og:description" content={`Гарантийные условия и порядок возврата автозапчастей ${name}. Гарантия 12 месяцев на оригинальные детали, возврат в течение 14 дней.`} />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            {
                                '@type': 'Question',
                                name: 'Какой срок гарантии на запчасти?',
                                acceptedAnswer: {
                                    '@type': 'Answer',
                                    text: 'На оригинальные детали гарантия составляет 12 месяцев. Гарантия распространяется на дефекты производства и скрытые недостатки.',
                                },
                            },
                            {
                                '@type': 'Question',
                                name: 'Как вернуть товар?',
                                acceptedAnswer: {
                                    '@type': 'Answer',
                                    text: 'Товар надлежащего качества можно вернуть в течение 14 дней с момента покупки. Для возврата заполните заявление, приложите товарный чек и паспорт.',
                                },
                            },
                        ],
                    }),
                }}/>
                <link rel="canonical" href={appRoutes.warrantyReturns.url()} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="mx-auto max-w-300">
                        {/* Breadcrumbs */}
                        <nav className="flex items-center gap-1.5 py-4 text-sm text-ts-text-secondary">
                            <Link href={appRoutes.home.url()} className="hover:text-ts-brand-blue transition-colors">Главная</Link>
                            <ChevronRight className="w-3.5 h-3.5"/>
                            <span className="text-ts-text-primary font-medium">Гарантия и возврат</span>
                        </nav>

                        {/* Title */}
                        <h1 className="text-3xl lg:text-4xl font-semibold text-ts-text-primary mb-10">
                            Гарантия и возврат
                        </h1>

                        {/* Warranty */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                <ShieldCheck className="w-6 h-6 text-ts-brand-blue"/>
                                Гарантийные условия
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {warrantyItems.map((item) => (
                                    <div
                                        key={item.title}
                                        className="bg-white rounded-lg p-6 shadow-sm border border-ts-border-input flex flex-col"
                                    >
                                        <div className="w-12 h-12 rounded-md bg-ts-brand-blue/10 flex items-center justify-center mb-4 shrink-0">
                                            <item.icon className="w-6 h-6 text-ts-brand-blue"/>
                                        </div>
                                        <h3 className="text-lg font-medium text-ts-text-primary mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-ts-text-secondary mb-4 flex-1">
                                            {item.description}
                                        </p>
                                        <ul className="space-y-1.5">
                                            {item.features.map((f) => (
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

                        {/* Return process */}
                        <section className="mb-10">
                            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                <h2 className="text-2xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                    <RotateCcw className="w-6 h-6 text-ts-brand-blue"/>
                                    Порядок возврата и обмена
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {returnSteps.map((step, i) => (
                                        <div key={step.title} className="relative">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-ts-brand-blue text-white text-sm font-semibold shrink-0">
                                                    {i + 1}
                                                </span>
                                                <div className="w-10 h-10 rounded-md bg-ts-brand-blue/10 flex items-center justify-center shrink-0">
                                                    <step.icon className="w-5 h-5 text-ts-brand-blue"/>
                                                </div>
                                            </div>
                                            <h3 className="text-base font-medium text-ts-text-primary mb-1">
                                                {step.title}
                                            </h3>
                                            <p className="text-sm text-ts-text-secondary">
                                                {step.description}
                                            </p>
                                            {i < returnSteps.length - 1 && (
                                                <ArrowRight className="hidden lg:block absolute -right-3 top-5 w-5 h-5 text-ts-border-input"/>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Terms */}
                        <section className="mb-10">
                            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                <h2 className="text-xl font-semibold text-ts-text-primary mb-5">
                                    Условия возврата
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-5 bg-ts-bg-gray rounded-md">
                                        <h3 className="text-sm font-semibold text-ts-text-primary mb-3 flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-ts-brand-blue"/>
                                            Товар надлежащего качества
                                        </h3>
                                        <ul className="space-y-2 text-sm text-ts-text-secondary">
                                            <li>• Возврат в течение 14 календарных дней</li>
                                            <li>• Товар не был в употреблении</li>
                                            <li>• Сохранена упаковка и все ярлыки</li>
                                            <li>• Товарный вид не нарушен</li>
                                            <li>• Наличие товарного и кассового чека</li>
                                        </ul>
                                    </div>
                                    <div className="p-5 bg-ts-bg-gray rounded-md">
                                        <h3 className="text-sm font-semibold text-ts-text-primary mb-3 flex items-center gap-2">
                                            <ShieldCheck className="w-4 h-4 text-ts-brand-blue"/>
                                            Товар ненадлежащего качества
                                        </h3>
                                        <ul className="space-y-2 text-sm text-ts-text-secondary">
                                            <li>• Возврат в течение гарантийного срока</li>
                                            <li>• Наличие заключения о браке</li>
                                            <li>• Бесплатная экспертиза за наш счёт</li>
                                            <li>• Возврат полной стоимости товара</li>
                                            <li>• Компенсация стоимости доставки</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* FAQs */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                <FileText className="w-6 h-6 text-ts-brand-blue"/>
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
                                    Нужна консультация?
                                </h2>
                                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                                    Наш специалист поможет разобраться в гарантийных условиях и оформить возврат или обмен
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
