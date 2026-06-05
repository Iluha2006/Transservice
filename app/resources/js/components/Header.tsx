import {Link, router, usePage} from '@inertiajs/react';
import {User, Menu, X} from "lucide-react";
import {useState} from "react";
import type {SyntheticEvent} from "react";
import {SearchBar} from '@/components/SearchBar';
import {SocialIcons} from '@/components/SocialIcons';

const navLinks = [
    {label: "Ассортимент", href: "#"},
    {label: "Оплата и доставка", href: "#"},
    {label: "Гарантия и возврат", href: "#"},
    {label: "О компании", href: "#"},
    {label: "Контакты", href: "#"},
    {label: "Акции", href: "#"},
    {label: "Новости", href: "#"},
];

interface HeaderProps {
    query?: string;
}

export function Header({query = ''}: HeaderProps) {
    const {company} = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState(query);

    function handleSearchSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = searchQuery.trim();

        if (trimmed.length === 0) {
            return;
        }

        router.visit('/search', {
            method: 'get',
            data: {q: trimmed},
        });
    }

    return (
        <header className="w-full">
            {/* ── Row 1: white bar — logo | phone+email | socials | cabinet ── */}
            <div className="bg-white border-b border-gray-200">
                <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="flex items-center justify-between gap-2 sm:gap-4 py-1.5 md:py-3">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="flex items-center shrink-0"
                        >
                            <img
                                src="/logo.svg"
                                alt="ТРАНССЕРВИС"
                                className="h-9 lg:h-10 w-auto"
                            />
                        </Link>

                        {/* Phone + email — center */}
                        <div className="hidden sm:flex flex-col items-start">
                            <a
                                href={`tel:${company.tel}`}
                                className="text-base lg:text-[22px] font-bold text-ts-text-primary hover:text-ts-brand-blue transition-colors leading-tight tracking-wide"
                            >
                                {company.phone}
                            </a>
                            <a
                                href={`mailto:${company.email}`}
                                className="text-sm text-ts-text-secondary hover:text-ts-brand-blue transition-colors"
                            >
                                {company.email}
                            </a>
                        </div>

                        {/* Social icons */}
                        <SocialIcons className="hidden md:flex" hrefs={company.socials}/>

                        {/* Personal cabinet button + burger */}
                        <div className="flex items-center gap-1">
                            <a
                                href="#"
                                className="hidden sm:flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 lg:py-2 border border-ts-brand-red-hover text-ts-brand-red-hover rounded-md text-sm font-medium hover:bg-ts-brand-red-hover hover:text-white transition-colors whitespace-nowrap"
                            >
                                <User className="w-4 h-4"/>
                                <span>Личный кабинет</span>
                            </a>

                            {/* Mobile burger */}
                            <button
                                className="sm:hidden p-2 text-ts-text-primary hover:text-ts-brand-blue"
                                onClick={() => setMobileOpen(!mobileOpen)}
                                aria-label="Меню"
                            >
                                {mobileOpen ? (
                                    <X className="w-6 h-6"/>
                                ) : (
                                    <Menu className="w-6 h-6"/>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Row 2: navigation bar ── */}
            <nav className="hidden sm:block bg-ts-brand-blue">
                <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <ul className="flex items-center">
                        {navLinks.map((link) => (
                            <li key={link.label} className="group relative">
                                <a
                                    href={link.href}
                                    className="block px-5 py-3 text-sm text-white font-medium whitespace-nowrap"
                                >
                                    {link.label}
                                </a>
                                <span
                                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-ts-brand-red scale-x-0 group-hover:scale-x-100 transition-transform origin-left"/>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* ── Row 3: search bar ── */}
            <div className="bg-ts-bg-search py-3 md:py-4">
                <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                        onSubmit={handleSearchSubmit}
                    />
                </div>
            </div>

            {/* ── Mobile menu ── */}
            {mobileOpen && (
                <div className="sm:hidden bg-ts-bg-search text-white overflow-y-auto max-h-[calc(100dvh-110px)]">
                    <div className="container mx-auto px-4 sm:px-3 lg:px-4 py-2">
                        <div className="py-3 border-b border-white/10 flex flex-col gap-0.5">
                            <a
                                href={`tel:${company.tel}`}
                                className="font-bold text-base"
                            >
                                {company.phone}
                            </a>
                            <a
                                href={`mailto:${company.email}`}
                                className="text-sm text-white/70"
                            >
                                {company.email}
                            </a>
                        </div>
                        <ul className="py-2">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="block py-2.5 text-sm border-b border-white/10 hover:text-white/80 transition-colors"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="py-3">
                            <a
                                href="#"
                                className="flex items-center gap-2 w-full px-4 py-2 border border-white/40 text-white rounded-md text-sm font-medium justify-center hover:bg-white/10 transition-colors"
                            >
                                <User className="w-4 h-4"/>
                                Личный кабинет
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
