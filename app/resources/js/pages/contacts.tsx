import {Head, Link, usePage} from '@inertiajs/react';
import {Phone, Mail, MapPin, Clock, ChevronRight} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {SocialIcons} from '@/components/SocialIcons';
import {useCallbackModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';
import type {CompanyData} from '@/types/company';

export default function Contacts() {
    const {company, app_url, name} = usePage<{company: CompanyData; app_url: string; name: string}>().props;
    const callbackModal = useCallbackModal();

    return (
        <>
            <Head title="Контакты">
                <meta name="description" content={`Контакты и реквизиты компании ${name}. Телефон, email, адрес, ИНН, КПП, ОГРН.`} />
                <meta property="og:title" content={`Контакты — ${name}`} />
                <meta property="og:description" content={`Контакты и реквизиты компании ${name}. Телефон, email, адрес, ИНН, КПП, ОГРН.`} />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Organization',
                        name: company.name,
                        url: app_url,
                        telephone: company.tel,
                        email: company.email,
                        contactPoint: {
                            '@type': 'ContactPoint',
                            telephone: company.tel,
                            contactType: 'sales',
                            email: company.sales_email || company.email,
                        },
                    }),
                }}/>
                <link rel="canonical" href={appRoutes.contacts.url()} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="mx-auto max-w-300">
                        {/* Breadcrumbs */}
                        <nav className="flex items-center gap-1.5 py-4 text-sm text-ts-text-secondary">
                            <Link href={appRoutes.home.url()} className="hover:text-ts-brand-blue transition-colors">Главная</Link>
                            <ChevronRight className="w-3.5 h-3.5"/>
                            <span className="text-ts-text-primary font-medium">Контакты</span>
                        </nav>

                        {/* Title */}
                        <h1 className="text-3xl lg:text-4xl font-semibold text-ts-text-primary mb-10">
                            Контакты
                        </h1>

                        {/* Two-column layout: contacts | legal */}
                        <section className="mb-10">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Left column — contacts + socials */}
                                <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                    <h2 className="text-xl font-semibold text-ts-text-primary mb-5">
                                        Контакты
                                    </h2>
                                    <dl className="space-y-4">
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                <Phone className="w-3.5 h-3.5 inline -mt-0.5 mr-1"/>
                                                Телефон
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary">
                                                <a href={`tel:${company.tel}`} className="hover:text-ts-brand-blue transition-colors">
                                                    {company.phone}
                                                </a>
                                            </dd>
                                        </div>
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                <Mail className="w-3.5 h-3.5 inline -mt-0.5 mr-1"/>
                                                Электронная почта
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary">
                                                <a href={`mailto:${company.email}`} className="hover:text-ts-brand-blue transition-colors">
                                                    {company.email}
                                                </a>
                                            </dd>
                                            {company.sales_email && (
                                                <a href={`mailto:${company.sales_email}`} className="block text-xs text-ts-text-secondary hover:text-ts-brand-blue transition-colors mt-0.5">
                                                    {company.sales_email} — отдел продаж
                                                </a>
                                            )}
                                        </div>
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                <MapPin className="w-3.5 h-3.5 inline -mt-0.5 mr-1"/>
                                                Адрес
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary">
                                                {company.address}
                                            </dd>
                                            <dd className="flex items-center gap-1.5 text-xs text-ts-text-secondary mt-1">
                                                <Clock className="w-3 h-3"/>
                                                Пн–Пт 9:00–19:00, Сб 10:00–16:00
                                            </dd>
                                        </div>
                                    </dl>

                                    <div className="mt-6 pt-6 border-t border-ts-border-input">
                                        <h3 className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-3">
                                            Мы в социальных сетях
                                        </h3>
                                        <SocialIcons hrefs={company.socials}/>
                                    </div>
                                </div>

                                {/* Right column — legal details */}
                                <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-ts-border-input">
                                    <h2 className="text-xl font-semibold text-ts-text-primary mb-5">
                                        Реквизиты компании
                                    </h2>
                                    <dl className="space-y-4">
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                Компания
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary">
                                                {company.name}
                                            </dd>
                                        </div>
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                Полное наименование
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary">
                                                {company.full_name}
                                            </dd>
                                        </div>
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                ИНН
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary font-mono">
                                                {company.inn}
                                            </dd>
                                        </div>
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                КПП
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary font-mono">
                                                {company.kpp}
                                            </dd>
                                        </div>
                                        <div className="p-4 bg-ts-bg-gray rounded-md">
                                            <dt className="text-xs font-medium text-ts-text-secondary uppercase tracking-wider mb-1">
                                                ОГРН
                                            </dt>
                                            <dd className="text-sm font-medium text-ts-text-primary font-mono">
                                                {company.ogrn}
                                            </dd>
                                        </div>
                                    </dl>
                                </div>
                            </div>
                        </section>

                        {/* Callback CTA */}
                        <section className="mb-10">
                            <div className="bg-ts-brand-blue rounded-lg p-8 md:p-10 text-white text-center">
                                <h2 className="text-2xl font-semibold mb-3">
                                    Не нашли нужную информацию?
                                </h2>
                                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                                    Оставьте заявку на обратный звонок — наш менеджер свяжется с вами в ближайшее время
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
