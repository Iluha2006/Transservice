import {Link, usePage} from '@inertiajs/react';
import {Phone, Mail} from "lucide-react";
import {SocialIcons} from '@/components/SocialIcons';
import {appRoutes} from '@/lib/app-routes';

export function Footer() {
    const columns = [
        {
            title: "О КОМПАНИИ",
            links: [
                {label: "О компании", href: appRoutes.about.url()},
                {label: "Контакты", href: appRoutes.contacts.url()},
            ],
        },
        {
            title: "ПОКУПАТЕЛЯМ",
            links: [
                {label: "Ассортимент", href: appRoutes.products.url()},
                {label: "Оплата и доставка", href: appRoutes.paymentDelivery.url()},
                {label: "Гарантия и возврат", href: appRoutes.warrantyReturns.url()},
            ],
        },
        {
            title: "ИНФОРМАЦИЯ",
            links: [
                "Акции",
                "Новости",
                {label: "Обработка персональных данных", href: appRoutes.dataProcessingPolicy()},
            ],
        },
    ];
    const {company} = usePage().props;
    const safeCompany = {
        name: company?.name || '',
        full_name: company?.full_name || '',
        inn: company?.inn || '',
        tel: company?.tel || '',
        phone: company?.phone || '',
        email: company?.email || '',
        socials: company?.socials || {},
    };
    const scrollToTop = () =>
        window.scrollTo({top: 0, behavior: "smooth"});

    return (
        <footer className="bg-ts-bg-footer text-white relative">
            {/* ── Bottom panel: logo/copyright | contacts | socials ── */}
            <div className="border-t border-white/10">
                <div className="container mx-auto px-4 sm:px-3 lg:px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        {/* Left — logo + copyright */}
                        <div className="flex flex-col items-center md:items-start gap-3">
                            <Link href={appRoutes.home.url()} className="flex items-center">
                                <img
                                    src="/logo.svg"
                                    alt="ТРАНССЕРВИС"
                                    className="h-8 w-auto"
                                />
                            </Link>
                            <p className="text-xs text-ts-text-footer">
                                © {new Date().getFullYear()}. Все права защищены.
                            </p>
                            <p className="text-xs text-ts-text-footer">
                                {safeCompany.name} · ИНН {safeCompany.inn}
                            </p>
                        </div>

                        {/* Center — phone + email */}
                        <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-ts-brand-blue"/>
                                <a href={`tel:${safeCompany.tel}`}
                                   className="text-white font-semibold text-sm hover:opacity-80 transition-opacity">
                                    {safeCompany.phone}
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-ts-brand-blue"/>
                                <a href={`mailto:${safeCompany.email}`}
                                   className="text-sm text-ts-text-footer hover:opacity-80 transition-opacity">
                                    {safeCompany.email}
                                </a>
                            </div>
                        </div>

                        {/* Right — socials */}
                        <SocialIcons hrefs={safeCompany.socials}/>
                    </div>
                </div>
            </div>

            {/* ── Top level: 4 columns ── */}
            <div className="container mx-auto px-4 sm:px-3 lg:px-4 pt-8 md:pt-10 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {columns.map((col) => (
                        <div key={col.title} className="min-w-0">
                            {/* Blue badge header */}
                            <div className="inline-block px-3 py-1.5 mb-5 text-xs font-bold uppercase tracking-wider text-white bg-ts-brand-blue rounded-sm">
                                {col.title}
                            </div>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => {
                                    const label = typeof link === 'string' ? link : link.label;
                                    const href = typeof link === 'string' ? '#' : link.href;

                                    return (
                                        <li key={label}>
                                            <Link
                                                href={href}
                                                className="text-sm text-ts-text-footer hover:text-white transition-colors"
                                            >
                                                {label}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll to top */}
            <button
                onClick={scrollToTop}
                aria-label="Наверх"
                className="fixed bottom-6 right-6 w-10 h-10 text-white bg-ts-brand-blue shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center z-50 rounded-md"
            >
                <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M18 15l-6-6-6 6"/>
                </svg>
            </button>
        </footer>
    );
}