const brands = [
    {
        name: 'BOSCH',
        color: 'var(--ts-color-brand-red)',
        description: 'Электрооборудование и системы впрыска для грузовиков',
    },
    {
        name: 'ZF',
        color: 'var(--ts-color-brand-blue)',
        description: 'Трансмиссии, мосты и системы подвески',
    },
    {
        name: 'VOLVO',
        color: 'var(--ts-color-brand-blue)',
        description: 'Оригинальные запчасти для грузовых автомобилей Volvo',
    },
    {
        name: 'SCANIA',
        color: 'var(--ts-color-brand-red)',
        description: 'Запчасти и расходники для грузовиков Scania',
    },
];

export function BrandLogos() {
    return (
        <section className="py-6 md:py-10 lg:py-12 bg-ts-bg-gray mb-10">
            <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                <h2 className="text-xl md:text-2xl font-bold text-ts-text-primary mb-4 md:mb-8">Мировые производители</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {brands.map((brand) => (
                        <a
                            key={brand.name}
                            href="#"
                            className="bg-white flex flex-col items-center text-center p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow rounded-md min-w-0"
                        >
                            <div className="h-14 md:h-16 flex items-center justify-center mb-3">
                                <span
                                    className="font-bold md:font-black text-2xl md:text-3xl tracking-tight leading-none truncate max-w-full"
                                    style={{color: brand.color}}
                                >
                                    {brand.name}
                                </span>
                            </div>
                            <p className="text-xs text-ts-text-secondary leading-relaxed">{brand.description}</p>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
