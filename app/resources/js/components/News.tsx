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
        <section className="py-12" style={{backgroundColor: '#F5F7F9', marginBottom: 40}}>
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-[#2C3E50] mb-8">Новости компании</h2>
                {/* items-stretch — equal card height */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                    {newsItems.map((news) => (
                        <article
                            key={news.title}
                            className="bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                            style={{borderRadius: 8}}
                        >
                            {/* Image */}
                            <div className="h-48 shrink-0 overflow-hidden">
                                <img
                                    src={news.image}
                                    alt={news.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Body — flex-1 pushes button to bottom */}
                            <div className="p-5 flex flex-col flex-1">
                                <p className="text-xs font-medium mb-2" style={{color: '#1A5BA5'}}>{news.date}</p>
                                <h3 className="font-bold text-[#2C3E50] text-sm mb-2 leading-snug">{news.title}</h3>
                                {/* flex-1 grows and pushes button to bottom */}
                                <p className="text-xs text-gray-500 mb-4 leading-relaxed flex-1">{news.teaser}</p>
                                <button
                                    className="px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 mt-auto self-start"
                                    style={{backgroundColor: '#1A5BA5', borderRadius: 8}}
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
