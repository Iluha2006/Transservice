import {Phone, Mail} from "lucide-react";

const socialLinks = [
    {
        name: "VK",
        bg: "#4680C2",
        icon: (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
                <path
                    d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14C20.67 22 22 20.67 22 15.07V8.93C22 3.33 20.67 2 15.07 2zm3.08 13.5h-1.73c-.65 0-.85-.52-2.02-1.7-1-.99-1.44-.99-1.69-.99-.35 0-.44.09-.44.56v1.55c0 .4-.13.63-1.17.63-1.73 0-3.64-1.04-4.99-3C5 10.27 4.57 8.5 4.57 8.5c0-.25.09-.48.56-.48h1.73c.42 0 .57.19.73.63.8 2.31 2.14 4.33 2.69 4.33.21 0 .3-.1.3-.64V10.1c-.07-1.15-.67-1.25-.67-1.65 0-.22.17-.44.46-.44h2.72c.37 0 .5.19.5.62v3.34c0 .37.17.5.27.5.21 0 .38-.13.76-.5 1.17-1.31 2-3.34 2-3.34.11-.25.31-.48.73-.48h1.73c.52 0 .63.27.52.62-.22 1-.23 1.04-1.96 3.45-.3.46-.42.67 0 1.1.3.31 1.27 1.21 1.92 1.96.5.59.83 1.08.95 1.42.1.34-.09.51-.49.51z"/>
            </svg>
        ),
    },
    {
        name: "Telegram",
        bg: "#29A8E8",
        icon: (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
                <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.68 7.93c-.12.56-.45.7-.91.44l-2.52-1.86-1.22 1.17c-.13.13-.25.25-.5.25l.18-2.56 4.6-4.16c.2-.18-.04-.28-.31-.1L7.77 14.5l-2.46-.77c-.53-.17-.54-.53.11-.78l9.63-3.71c.44-.16.83.11.59.56z"/>
            </svg>
        ),
    },
    {
        name: "WhatsApp",
        bg: "#25D366",
        icon: (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
                <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
        ),
    },
];

const columns = [
    {
        title: "О КОМПАНИИ",
        links: [
            "О компании",
            "Автомагазинам",
            "Для ТСО",
            "Поставщикам",
            "Партнёрам",
        ],
    },
    {
        title: "ПОКУПАТЕЛЯМ",
        links: [
            "Каталог",
            "Оплата",
            "Условия доставки",
            "Система возвратов",
            "Мелкий опт",
        ],
    },
    {
        title: "ИНФОРМАЦИЯ",
        links: [
            "Полезные статьи",
            "Условия оферты",
            "Регламенты складов",
            "Тех. документация",
            "Гарантия",
        ],
    },
    {
        title: "НОВОСТИ",
        links: [
            "Архив новостей",
            "Обзоры брендов",
            "Пресс-релизы",
            "Акции",
            "Анонсы",
        ],
    },
];

export function Footer() {
    const scrollToTop = () =>
        window.scrollTo({top: 0, behavior: "smooth"});

    return (
        <footer
            style={{backgroundColor: "#22252A"}}
            className="text-white relative"
        >
            {/* ── Bottom panel: logo/copyright | contacts | socials ── */}
            <div className="border-t border-white/10">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        {/* Left — logo + copyright */}
                        <div className="flex flex-col items-center md:items-start gap-1">
                            <a href="#" className="flex items-center gap-2">
                                <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                                    <circle cx="20" cy="20" r="19" stroke="#E31E24" strokeWidth="2" fill="transparent"/>
                                    <path d="M20 6 C12 6 6 12 6 20 C6 28 12 34 20 34" stroke="#E31E24" strokeWidth="3"
                                          strokeLinecap="round" fill="none"/>
                                    <path d="M20 34 C28 34 34 28 34 20 C34 12 28 6 20 6" stroke="#1A5BA5"
                                          strokeWidth="3" strokeLinecap="round" fill="none"/>
                                    <circle cx="20" cy="20" r="4" fill="#E31E24"/>
                                    <circle cx="20" cy="20" r="2" fill="white"/>
                                </svg>
                                <span className="font-black tracking-wide" style={{color: "rgba(255,255,255,0.7)"}}>
                                    ТРАНССЕРВИС
                                </span>
                            </a>
                            <p className="text-xs" style={{color: "#A0AAB5"}}>
                                © 2025. Все права защищены.
                            </p>
                            <p className="text-xs" style={{color: "#A0AAB5"}}>
                                ООО «Транссервис» · ИНН 7700000000
                            </p>
                        </div>

                        {/* Center — phone + email */}
                        <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" style={{color: "#1A5BA5"}}/>
                                <a href="tel:+78007776688"
                                   className="text-white font-semibold text-sm hover:opacity-80 transition-opacity">
                                    +7 800 777-66-88
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" style={{color: "#1A5BA5"}}/>
                                <a href="mailto:info@transserv.ru"
                                   className="text-sm hover:opacity-80 transition-opacity" style={{color: "#A0AAB5"}}>
                                    info@transserv.ru
                                </a>
                            </div>
                        </div>

                        {/* Right — socials */}
                        <div className="flex items-center gap-2">
                            {socialLinks.map((s) => (
                                <a key={s.name} href="#" aria-label={s.name}
                                   className="w-9 h-9 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                                   style={{backgroundColor: s.bg}}>
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Top level: 4 columns ── */}
            <div className="container mx-auto px-4 pt-10 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {columns.map((col) => (
                        <div key={col.title}>
                            {/* Blue badge header */}
                            <div
                                className="inline-block px-3 py-1.5 mb-5 text-xs font-bold uppercase tracking-wider text-white"
                                style={{
                                    backgroundColor: "#1A5BA5",
                                    borderRadius: 4,
                                }}
                            >
                                {col.title}
                            </div>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm transition-colors"
                                            style={{color: "#A0AAB5"}}
                                            onMouseEnter={(e) =>
                                                (e.currentTarget.style.color =
                                                    "#FFFFFF")
                                            }
                                            onMouseLeave={(e) =>
                                                (e.currentTarget.style.color =
                                                    "#A0AAB5")
                                            }
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll to top */}
            <button
                onClick={scrollToTop}
                aria-label="Наверх"
                className="fixed bottom-6 right-6 w-10 h-10 text-white shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center z-50"
                style={{backgroundColor: "#1A5BA5", borderRadius: 8}}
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
