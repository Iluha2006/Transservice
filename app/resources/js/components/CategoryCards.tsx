const categories = [
    {
        title: 'Для магазинов',
        subtitle: 'Оптовые поставки запчастей для розничных магазинов',
        image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&auto=format&fit=crop',
        buttonText: 'Стать партнером',
    },
    {
        title: 'Для автопарков',
        subtitle: 'Обслуживание грузового и коммерческого транспорта',
        image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&auto=format&fit=crop',
        buttonText: 'Стать партнером',
    },
    {
        title: 'Для поставщиков',
        subtitle: 'Размещение товаров на нашем складском комплексе',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop',
        buttonText: 'Стать партнером',
    },
];

export function CategoryCards() {
    return (
        <section className="bg-white py-8" style={{marginBottom: 40}}>
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((cat) => (
                        <div
                            key={cat.title}
                            className="relative overflow-hidden shadow-md group"
                            style={{borderRadius: 8}}
                        >
                            <img
                                src={cat.image}
                                alt={cat.title}
                                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent"/>
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <h3 className="text-white text-xl font-bold mb-1">{cat.title}</h3>
                                <p className="text-white/80 text-xs mb-4">{cat.subtitle}</p>
                                <button
                                    className="px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                                    style={{backgroundColor: '#E31E24', borderRadius: 8}}
                                >
                                    {cat.buttonText}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
