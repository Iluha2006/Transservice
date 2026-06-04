const newsItems = [
    {
        date: '15 марта 2025',
        title: 'Расширение ассортимента MARSHALL — новые позиции в каталоге',
        teaser: 'В марте 2025 года ассортимент торговой марки MARSHALL пополнился более чем 200 новыми артикулами для коммерческого транспорта.',
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&auto=format&fit=crop',
    },
    {
        date: '28 декабря 2024',
        title: 'График работы склада в праздничные дни',
        teaser: 'Уважаемые партнёры! Сообщаем о режиме работы складского комплекса и службы доставки в новогодние праздники.',
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&auto=format&fit=crop',
    },
    {
        date: '10 января 2025',
        title: 'Транссервис — официальный дистрибьютор ZF в России',
        teaser: 'Мы рады сообщить о получении статуса официального дистрибьютора продукции ZF для рынка коммерческого транспорта.',
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format&fit=crop',
    },
];

export function News() {
    return (
        <section className="py-6 md:py-10 lg:py-12 bg-ts-bg-gray mb-10">
            <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                <h2 className="text-xl md:text-2xl font-bold text-ts-text-primary mb-4 md:mb-8">Новости компании</h2>
                {/* items-stretch — equal card height */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
                    {newsItems.map((news) => (
                        <article
                            key={news.title}
                            className="bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col rounded-md min-w-0"
                        >
                            {/* Image */}
                            <div className="h-36 sm:h-40 md:h-48 shrink-0 overflow-hidden">
                                <img
                                    src={news.image}
                                    alt={news.title}
                                    className="w-full h-full object-cover hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
                                />
                            </div>

                            {/* Body — flex-1 pushes button to bottom */}
                            <div className="p-4 md:p-5 flex flex-col flex-1">
                                <p className="text-xs font-medium text-ts-brand-blue mb-2">{news.date}</p>
                                <h3 className="font-bold text-ts-text-primary text-sm mb-2 leading-snug">{news.title}</h3>
                                {/* flex-1 grows and pushes button to bottom */}
                                <p className="text-xs text-ts-text-secondary mb-4 leading-relaxed flex-1">{news.teaser}</p>
                                <button
                                    className="px-4 py-2 text-sm font-semibold text-white bg-ts-brand-blue transition-opacity hover:opacity-90 mt-auto self-start rounded-md"
                                >
                                    Подробнее
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
