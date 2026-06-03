import {User, Search, Menu, X} from "lucide-react";
import {useState} from "react";

const navLinks = [
    {label: "Компании", href: "#"},
    {label: "Каталог", href: "#"},
    {label: "Оплата и доставка", href: "#"},
    {label: "Гарантия и возврат", href: "#"},
    {label: "Акции", href: "#"},
    {label: "Новости", href: "#"},
];

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="w-full">
            {/* ── Row 1: white bar — logo | phone+email | socials | cabinet ── */}
            <div className="bg-white border-b border-gray-200">
                <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="flex items-center justify-between gap-2 sm:gap-4 py-1.5 md:py-3">
                        {/* Logo */}
                        <a
                            href="#"
                            className="flex items-center gap-2.5 shrink-0"
                        >
                            <div className="relative w-9 h-9 lg:w-10 lg:h-10 shrink-0">
                                {/* Outer ring — red/orange */}
                                <svg
                                    viewBox="0 0 40 40"
                                    className="w-9 h-9 lg:w-10 lg:h-10"
                                    fill="none"
                                >
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="19"
                                        stroke="#cc0000"
                                        strokeWidth="2"
                                        fill="white"
                                    />
                                    <path
                                        d="M20 6 C12 6 6 12 6 20 C6 28 12 34 20 34"
                                        stroke="#cc0000"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        fill="none"
                                    />
                                    <path
                                        d="M20 34 C28 34 34 28 34 20 C34 12 28 6 20 6"
                                        stroke="#0066cc"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        fill="none"
                                    />
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="5"
                                        fill="#cc0000"
                                    />
                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="2.5"
                                        fill="white"
                                    />
                                </svg>
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-lg sm:text-xl lg:text-[22px] font-black tracking-wide text-ts-text-primary leading-none">
                                    ТРАНССЕРВИС
                                </span>
                            </div>
                        </a>

                        {/* Phone + email — center */}
                        <div className="hidden sm:flex flex-col items-start">
                            <a
                                href="tel:+78007776688"
                                className="text-base lg:text-[22px] font-bold text-ts-text-primary hover:text-ts-brand-blue transition-colors leading-tight tracking-wide"
                            >
                                +7 800 777-66-88
                            </a>
                            <a
                                href="mailto:info@transserv.ru"
                                className="text-sm text-ts-text-secondary hover:text-ts-brand-blue transition-colors"
                            >
                                info@transserv.ru
                            </a>
                        </div>

                        {/* Social icons */}
                        <div className="hidden md:flex items-center gap-1.5">
                            {/* VK */}
                            <a
                                href="#"
                                aria-label="ВКонтакте"
                                className="w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                                style={{backgroundColor: "#4680C2"}}
                            >
                                <svg
                                    className="w-[18px] h-[18px] lg:w-5 lg:h-5"
                                    viewBox="0 0 24 24"
                                    fill="white"
                                >
                                    <path
                                        d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14C20.67 22 22 20.67 22 15.07V8.93C22 3.33 20.67 2 15.07 2zm3.08 13.5h-1.73c-.65 0-.85-.52-2.02-1.7-1-.99-1.44-.99-1.69-.99-.35 0-.44.09-.44.56v1.55c0 .4-.13.63-1.17.63-1.73 0-3.64-1.04-4.99-3C5 10.27 4.57 8.5 4.57 8.5c0-.25.09-.48.56-.48h1.73c.42 0 .57.19.73.63.8 2.31 2.14 4.33 2.69 4.33.21 0 .3-.1.3-.64V10.1c-.07-1.15-.67-1.25-.67-1.65 0-.22.17-.44.46-.44h2.72c.37 0 .5.19.5.62v3.34c0 .37.17.5.27.5.21 0 .38-.13.76-.5 1.17-1.31 2-3.34 2-3.34.11-.25.31-.48.73-.48h1.73c.52 0 .63.27.52.62-.22 1-.23 1.04-1.96 3.45-.3.46-.42.67 0 1.1.3.31 1.27 1.21 1.92 1.96.5.59.83 1.08.95 1.42.1.34-.09.51-.49.51z"/>
                                </svg>
                            </a>
                            {/* Telegram */}
                            <a
                                href="#"
                                aria-label="Telegram"
                                className="w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                                style={{backgroundColor: "#29A8E8"}}
                            >
                                <svg
                                    className="w-[18px] h-[18px] lg:w-5 lg:h-5"
                                    viewBox="0 0 24 24"
                                    fill="white"
                                >
                                    <path
                                        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.68 7.93c-.12.56-.45.7-.91.44l-2.52-1.86-1.22 1.17c-.13.13-.25.25-.5.25l.18-2.56 4.6-4.16c.2-.18-.04-.28-.31-.1L7.77 14.5l-2.46-.77c-.53-.17-.54-.53.11-.78l9.63-3.71c.44-.16.83.11.59.56z"/>
                                </svg>
                            </a>
                            {/* WhatsApp */}
                            <a
                                href="#"
                                aria-label="WhatsApp"
                                className="w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                                style={{backgroundColor: "#25D366"}}
                            >
                                <svg
                                    className="w-[18px] h-[18px] lg:w-5 lg:h-5"
                                    viewBox="0 0 24 24"
                                    fill="white"
                                >
                                    <path
                                        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                </svg>
                            </a>
                        </div>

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
                    <div className="relative flex">
                        <input
                            type="text"
                            placeholder="Введите артикул или название детали..."
                            className="flex-1 px-4 py-2.5 sm:px-5 sm:py-3 text-sm text-ts-text-primary placeholder:text-ts-text-secondary focus:outline-none focus:ring-2 focus:ring-ts-brand-blue bg-white border border-ts-border-input rounded-l-md"
                        />
                        <button
                            className="px-3 sm:px-4 text-white bg-ts-brand-blue flex items-center justify-center hover:opacity-90 transition-opacity shrink-0 rounded-r-md"
                        >
                            <Search className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Mobile menu ── */}
            {mobileOpen && (
                <div className="sm:hidden bg-ts-bg-search text-white overflow-y-auto max-h-[calc(100dvh-110px)]">
                    <div className="container mx-auto px-2 sm:px-3 lg:px-4 py-2">
                        <div className="py-3 border-b border-white/10 flex flex-col gap-0.5">
                            <a
                                href="tel:+78007776688"
                                className="font-bold text-base"
                            >
                                +7 800 777-66-88
                            </a>
                            <a
                                href="mailto:info@transserv.ru"
                                className="text-sm text-white/70"
                            >
                                info@transserv.ru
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
