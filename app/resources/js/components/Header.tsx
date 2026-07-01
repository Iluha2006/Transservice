import {Link, router, usePage} from '@inertiajs/react';
import {User, Menu, X, Phone, LogOut, ShoppingCart} from "lucide-react";
import {useState, useEffect, useRef} from "react";
import type {SyntheticEvent} from "react";
import {SearchBar} from '@/components/SearchBar';
import type {SearchType} from '@/components/SearchBar';
import {SocialIcons} from '@/components/SocialIcons';
import {useCallbackModal, useAuthModal} from '@/contexts/modal-context';
import {appRoutes} from '@/lib/app-routes';
import { navLinks } from '@/route/navigation';
import type {Auth} from '@/types/auth';

interface HeaderProps {
    query?: string;
    searchType?: SearchType;
}

export function Header({query = '', searchType: initialSearchType}: HeaderProps) {

    const {company, auth, cartCount} = usePage<{company?: Record<string, string>; auth?: Auth; cartCount?: number}>().props;

    const safeCompany = {
        tel: company?.tel || '',
        phone: company?.phone || '',
        email: company?.email || '',
        socials: company?.socials || {}
    };

    const user = auth?.user;
    const isAuthenticated = !!user;

    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState(query);
    const [searchType, setSearchType] = useState<SearchType>(initialSearchType ?? 'exact_number');
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const userMenuRef = useRef<HTMLDivElement>(null);
    const callbackModal = useCallbackModal();
    const authModal = useAuthModal();

    const cartItemsCount = cartCount ?? 0;

    useEffect(() => {
        function onClick(e: MouseEvent) {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
                setUserMenuOpen(false);
            }
        }
        document.addEventListener('mousedown', onClick);

        return () => document.removeEventListener('mousedown', onClick);
    }, []);

    function handleLogout() {
        router.post(appRoutes.logout.url());
    }

    useEffect(() => {
        if (!mobileOpen) {
            return;
        }

        function onKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') {
                setMobileOpen(false);
            }
        }

        document.addEventListener('keydown', onKeyDown);

        return () => document.removeEventListener('keydown', onKeyDown);
    }, [mobileOpen]);

    function handleSearchSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = searchQuery.trim();

        if (trimmed.length === 0) {
            return;
        }

        router.visit(appRoutes.search.url(), {
            method: 'get',
            data: {q: trimmed, search_type: searchType},
        });
    }

    function handleSearchTypeChange(type: SearchType) {
        setSearchType(type);

        const trimmed = searchQuery.trim();

        if (trimmed.length === 0) {
            return;
        }

        router.visit(appRoutes.search.url(), {
            method: 'get',
            data: {q: trimmed, search_type: type},
            preserveState: true,
            replace: true,
        });
    }

    return (
        <header className="w-full">
            {/* ── Row 1: white bar — logo | phone+email | socials | cabinet ── */}
            <div className="bg-white border-b border-ts-border-input gap-80">
                <div className="container mx-auto px-2 sm:px-3 lg:px-4 ">
                    <div className="flex items-center justify-between gap-2 sm:gap-4 py-1.5 md:py-3">
                        {/* Logo */}
                        <Link
                            href={appRoutes.home.url()}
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
                                href={`tel:${safeCompany.tel}`}
                                className="text-base lg:text-[22px] font-bold text-ts-text-primary hover:text-ts-brand-blue transition-colors leading-tight tracking-wide"
                            >
                                {safeCompany.phone}
                            </a>
                            <a
                                href={`mailto:${safeCompany.email}`}
                                className="text-sm text-ts-text-secondary hover:text-ts-brand-blue transition-colors"
                            >
                                {safeCompany.email}
                            </a>
                        </div>

                        {/* Social icons */}
                        <SocialIcons className="hidden md:flex" hrefs={safeCompany.socials}/>

                        {/* Callback button */}
                        <button
                            onClick={() => callbackModal.open()}
                            className="hidden sm:flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 lg:py-2 border border-ts-brand-blue text-ts-brand-blue rounded-md text-sm font-medium hover:bg-ts-brand-blue hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                            <Phone className="w-4 h-4"/>
                            <span>Заказать звонок</span>
                        </button>


                        <div className="flex items-center gap-1">

                            <button
                                onClick={() => callbackModal.open()}
                                className="sm:hidden p-2 text-ts-brand-blue hover:text-ts-brand-blue-hover transition-colors"
                                aria-label="Заказать звонок"
                            >
                                <Phone className="w-5 h-5"/>
                            </button>


                            {isAuthenticated && (
                                <Link
                                    href={appRoutes.cart.index.url()}
                                    className="relative flex items-center m-3 justify-center w-10 h-10 rounded-full hover:bg-ts-bg-gray transition-colors"
                                    title="Корзина"
                                >
                                    <ShoppingCart className="w-6 h-6 text-ts-text-primary" />
                                    {cartItemsCount > 0 && (
                                        <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center rounded-full text-xs font-bold text-white bg-ts-brand-red">
                                            {cartItemsCount > 99 ? '99+' : cartItemsCount}
                                        </span>
                                    )}
                                </Link>
                            )}


                            {isAuthenticated ? (
                                <div className="relative" ref={userMenuRef}>
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="hidden sm:flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 lg:py-2 border border-ts-brand-red-hover text-ts-brand-red-hover rounded-md text-sm font-medium hover:bg-ts-brand-red-hover hover:text-white transition-colors whitespace-nowrap"
                                    >
                                        <User className="w-4 h-4"/>
                                        <span>{user?.name || 'Пользователь'}</span>
                                    </button>
                                    {userMenuOpen && (
                                        <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-ts-border-input py-1 z-dropdown">
                                            <Link
                                                href={appRoutes.profile.url()}
                                                className="block px-4 py-2 text-sm text-ts-text-primary hover:bg-ts-bg-gray transition-colors"
                                                onClick={() => setUserMenuOpen(false)}
                                            >
                                                Профиль
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-ts-text-primary hover:bg-ts-bg-gray transition-colors"
                                            >
                                                <LogOut className="w-4 h-4"/>
                                                Выйти
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <button
                                    onClick={() => authModal.open(true, true)}
                                    className="hidden sm:flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 lg:py-2 border border-ts-brand-red-hover text-ts-brand-red-hover rounded-md text-sm font-medium hover:bg-ts-brand-red-hover hover:text-white transition-colors whitespace-nowrap"
                                >
                                    <User className="w-4 h-4"/>
                                    <span>Личный кабинет</span>
                                </button>
                            )}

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
                                <Link
                                    href={link.href}
                                    className="block px-5 py-3 text-sm text-white font-medium whitespace-nowrap"
                                >
                                    {link.label}
                                </Link>
                                <span
                                    className="absolute bottom-0 left-0 right-0 h-0.75 bg-ts-brand-red scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
                                />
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
                        searchType={searchType}
                        onSearchTypeChange={handleSearchTypeChange}
                    />
                </div>
            </div>

            {/* ── Mobile menu ── */}
            {mobileOpen && (
                <div className="sm:hidden bg-ts-bg-search text-white overflow-y-auto max-h-[calc(100dvh-110px)]">
                    <div className="container mx-auto px-4 sm:px-3 lg:px-4 py-2">
                        <div className="py-3 border-b border-white/10 flex flex-col gap-0.5">
                            <a
                                href={`tel:${safeCompany.tel}`}
                                className="font-bold text-base"
                            >
                                {safeCompany.phone}
                            </a>
                            <a
                                href={`mailto:${safeCompany.email}`}
                                className="text-sm text-white/70"
                            >
                                {safeCompany.email}
                            </a>
                            <button
                                onClick={() => {
                                    setMobileOpen(false);
                                    callbackModal.open();
                                }}
                                className="text-xs text-white/60 hover:text-white transition-colors underline underline-offset-2 text-left"
                            >
                                Заказать звонок
                            </button>
                        </div>
                        <ul className="py-2">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="block py-2.5 text-sm border-b border-white/10 hover:text-white/80 transition-colors"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="py-3">
                            {isAuthenticated ? (
                                <div className="space-y-2">
                                    <Link
                                        href={appRoutes.profile.url()}
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-2 w-full px-4 py-2 border border-white/40 text-white rounded-md text-sm font-medium justify-center hover:bg-white/10 transition-colors"
                                    >
                                        <User className="w-4 h-4"/>
                                        {user?.name || 'Пользователь'}
                                    </Link>
                                    <button
                                        onClick={() => {
                                            setMobileOpen(false);
                                            handleLogout();
                                        }}
                                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-white/70 hover:text-white transition-colors justify-center"
                                    >
                                        <LogOut className="w-4 h-4"/>
                                        Выйти
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => {
                                        setMobileOpen(false);
                                        authModal.open(true, true);
                                    }}
                                    className="flex items-center gap-2 w-full px-4 py-2 border border-white/40 text-white rounded-md text-sm font-medium justify-center hover:bg-white/10 transition-colors"
                                >
                                    <User className="w-4 h-4"/>
                                    Личный кабинет
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
