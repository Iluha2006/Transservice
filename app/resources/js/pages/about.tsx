import {Head, Link, usePage} from '@inertiajs/react';
import {
    Warehouse,
    ArrowRightLeft,
    Zap,
    ShieldCheck,
    Phone,
    ChevronRight,
    Target,
    Package,
    CheckCircle2,
} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {SocialIcons} from '@/components/SocialIcons';
import {useCallbackModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';
import type {CompanyData} from '@/types/company';

const advantages = [
    {
        icon: Warehouse,
        title: 'Собственный склад',
        description: 'Современный складской комплекс площадью более 5 000 м² с профессиональной системой хранения и автоматизированным учётом.',
    },
    {
        icon: ArrowRightLeft,
        title: 'Прямые поставки',
        description: 'Работаем напрямую с ведущими мировыми производителями автозапчастей — без посредников, что обеспечивает конкурентные цены.',
    },
    {
        icon: Zap,
        title: 'Быстрая логистика',
        description: 'Собственный автопарк и курьерская служба. Доставка по городу осуществляется в день заказа, по России — от 1 дня.',
    },
    {
        icon: ShieldCheck,
        title: 'Оригинальные детали',
        description: 'Гарантируем подлинность на все позиции. Только сертифицированная продукция от официальных дистрибьюторов.',
    },
];

const stats = [
    { value: '5 000+', label: 'Товарных позиций' },
    { value: '15+', label: 'Лет на рынке' },
    { value: '500+', label: 'Постоянных клиентов' },
    { value: '50+', label: 'Брендов-партнёров' },
];

export default function About() {
    const {company, app_url, name} = usePage<{company: CompanyData; app_url: string; name: string}>().props;
    const callbackModal = useCallbackModal();

    return (
        <>
            <Head title="О компании">
                <meta name="description" content={`${name} — оптовый поставщик автозапчастей для коммерческого транспорта. Собственный склад 5 000 м², прямые поставки, доставка по России. Более 15 лет на рынке.`} />
                <meta property="og:title" content={`О компании — ${name}`} />
                <meta property="og:description" content={`${name} — оптовый поставщик автозапчастей для коммерческого транспорта. Собственный склад 5 000 м², прямые поставки, доставка по России. Более 15 лет на рынке.`} />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Organization',
                        name: name,
                        url: app_url,
                        description: 'Оптовый гипермаркет автозапчастей для коммерческого транспорта. Собственный склад 5 000 м², 15 лет на рынке.',
                        areaServed: 'RU',
                        numberOfEmployees: { '@type': 'QuantitativeValue', value: 50 },
                    }),
                }}/>
                <link rel="canonical" href={appRoutes.about.url()} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="mx-auto max-w-300">
                        {/* Breadcrumbs */}
                        <nav className="flex items-center gap-1.5 py-4 text-sm text-ts-text-secondary">
                            <Link href={appRoutes.home.url()} className="hover:text-ts-brand-blue transition-colors">Главная</Link>
                            <ChevronRight className="w-3.5 h-3.5"/>
                            <span className="text-ts-text-primary font-medium">О компании</span>
                        </nav>

                        {/* Title */}
                        <h1 className="text-3xl lg:text-4xl font-semibold text-ts-text-primary mb-4">
                            О компании
                        </h1>
                        <p className="text-lg text-ts-text-secondary mb-10 max-w-2xl">
                            {company.tagline}
                        </p>

                        {/* About text + contacts sidebar */}
                        <section className="mb-10">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Main content */}
                                <div className="lg:col-span-2 bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                    <h2 className="text-xl font-semibold text-ts-text-primary mb-4">
                                        {company.name} — ваш надёжный поставщик автозапчастей
                                    </h2>
                                    <div className="space-y-4 text-sm text-ts-text-secondary leading-relaxed">
                                        <p>
                                            {company.full_name} — динамично развивающаяся компания, специализирующаяся на
                                            оптовых поставках автозапчастей для коммерческого транспорта. Мы работаем с
                                            ведущими мировыми производителями и гарантируем высокое качество всей продукции.
                                        </p>
                                        <p>
                                            Наш складской комплекс оснащён современным оборудованием и системами
                                            автоматизации, что позволяет обрабатывать до 500 заказов в день. Мы постоянно
                                            расширяем ассортимент и улучшаем качество обслуживания.
                                        </p>
                                        <p>
                                            За годы работы мы заслужили доверие сотен клиентов по всей России. Наш подход
                                            основан на принципах честности, прозрачности и индивидуального подхода к
                                            каждому заказчику.
                                        </p>
                                    </div>
                                </div>

                                {/* Sidebar — contacts */}
                                <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input h-fit">
                                    <h3 className="text-sm font-semibold text-ts-text-primary mb-4 uppercase tracking-wider">
                                        Контакты
                                    </h3>
                                    <dl className="space-y-4">
                                        <div>
                                            <dt className="text-xs font-medium text-ts-text-secondary mb-0.5">Телефон</dt>
                                            <dd>
                                                <a href={`tel:${company.tel}`} className="text-sm font-medium text-ts-brand-blue hover:text-ts-brand-blue-hover transition-colors">
                                                    {company.phone}
                                                </a>
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-medium text-ts-text-secondary mb-0.5">Электронная почта</dt>
                                            <dd>
                                                <a href={`mailto:${company.email}`} className="text-sm font-medium text-ts-brand-blue hover:text-ts-brand-blue-hover transition-colors break-all">
                                                    {company.email}
                                                </a>
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-medium text-ts-text-secondary mb-0.5">Адрес</dt>
                                            <dd className="text-sm text-ts-text-primary">{company.address}</dd>
                                        </div>
                                    </dl>
                                    <div className="mt-5 pt-4 border-t border-ts-border-input">
                                        <SocialIcons hrefs={company.socials}/>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Stats */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10">
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                                    {stats.map((s) => (
                                        <div key={s.label}>
                                            <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                                                {s.value}
                                            </div>
                                            <div className="text-sm text-white/70">
                                                {s.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Advantages */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                <Target className="w-6 h-6 text-ts-brand-blue"/>
                                Наши преимущества
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {advantages.map((a) => (
                                    <div
                                        key={a.title}
                                        className="bg-white rounded-lg p-6 shadow-sm border border-ts-border-input flex gap-4"
                                    >
                                        <div className="w-12 h-12 rounded-md bg-ts-brand-blue/10 flex items-center justify-center shrink-0">
                                            <a.icon className="w-6 h-6 text-ts-brand-blue"/>
                                        </div>
                                        <div>
                                            <h3 className="text-base font-medium text-ts-text-primary mb-1">{a.title}</h3>
                                            <p className="text-sm text-ts-text-secondary leading-relaxed">{a.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Products / services */}
                        <section className="mb-10">
                            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                <h2 className="text-xl font-semibold text-ts-text-primary mb-6 flex items-center gap-3">
                                    <Package className="w-6 h-6 text-ts-brand-blue"/>
                                    Наша продукция
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {[
                                        {title: 'Двигатель и трансмиссия', items: ['Поршневая группа', 'ГРМ', 'Сцепление', 'КПП']},
                                        {title: 'Тормозная система', items: ['Колодки и диски', 'Суппорты', 'Тормозные шланги', 'ABS']},
                                        {title: 'Подвеска и рулевое', items: ['Амортизаторы', 'Рычаги и сайлентблоки', 'Шаровые опоры', 'Рулевые рейки']},
                                    ].map((group) => (
                                        <div key={group.title} className="p-4 bg-ts-bg-gray rounded-md">
                                            <h3 className="text-sm font-semibold text-ts-text-primary mb-3">{group.title}</h3>
                                            <ul className="space-y-1.5">
                                                {group.items.map((item) => (
                                                    <li key={item} className="flex items-center gap-2 text-sm text-ts-text-secondary">
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-ts-brand-blue shrink-0"/>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Callback CTA */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10 text-white text-center">
                                <h2 className="text-2xl font-semibold mb-3">
                                    Хотите узнать больше?
                                </h2>
                                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                                    Оставьте заявку — наш менеджер расскажет о сотрудничестве, ассортименте и условиях работы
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
