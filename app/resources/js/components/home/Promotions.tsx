const promotions = [
    {
        label: 'АКЦИЯ',
        title: 'Фильтры и расходники для грузовых авто',
        teaser: 'Широкий ассортимент масляных, воздушных и топливных фильтров ведущих производителей.',
        discount: 'Скидки до 15%',
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&auto=format&fit=crop',
        buttonText: 'Подробнее',
    },
    {
        label: 'АКЦИЯ',
        title: 'Тормозные системы — весенняя распродажа',
        teaser: 'Тормозные диски, колодки, суппорты ведущих производителей по специальным ценам.',
        discount: 'Скидки до 20%',
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&auto=format&fit=crop',
        buttonText: 'Подробнее',
    },
    {
        label: 'НОВИНКА',
        title: 'Запчасти MARSHALL — расширение каталога 2025',
        teaser: 'Новые позиции для коммерческого транспорта уже на складе. Более 200 новых артикулов.',
        discount: null,
        image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop',
        buttonText: 'Смотреть каталог',
    },
];

export function Promotions() {
    return (
        <section className="bg-white py-6 md:py-10 lg:py-12 mb-10">
            <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                <h2 className="text-xl md:text-2xl font-bold text-ts-text-primary mb-4 md:mb-8">Действующие акции</h2>
                {/* align-items: stretch ensures equal card height */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
                    {promotions.map((promo) => (
                        <div
                            key={promo.title}
                            className="bg-white shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col rounded-md min-w-0"
                        >
                            {/* Image */}
                            <div className="relative h-36 sm:h-40 md:h-48 shrink-0 overflow-hidden">
                                <img
                                    src={promo.image}
                                    alt={promo.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-ts-brand-blue/70 to-transparent"/>
                                <span
                                    className="absolute top-3 left-3 text-white text-xs font-bold px-2 py-0.5 bg-ts-brand-red rounded-sm"
                                >
                                    {promo.label}
                                </span>
                                {promo.discount && (
                                    <span className="absolute bottom-3 left-3 text-white font-bold text-lg">
                                        {promo.discount}
                                    </span>
                                )}
                            </div>

                            {/* Body — flex-1 pushes button to bottom */}
                            <div className="p-4 md:p-5 flex flex-col flex-1">
                                <h3 className="font-bold text-ts-text-primary text-sm mb-2 leading-snug">{promo.title}</h3>
                                {/* flex-1 makes this grow and push button down */}
                                <p className="text-xs text-ts-text-secondary mb-4 leading-relaxed flex-1">{promo.teaser}</p>
                                <button
                                    className="w-full py-2 text-sm font-semibold text-white bg-ts-brand-red transition-opacity hover:opacity-90 mt-auto rounded-md"
                                >
                                    {promo.buttonText}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
