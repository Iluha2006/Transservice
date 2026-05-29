const brands = [
    {
        name: 'BOSCH',
        color: '#E31E24',
        description: 'Электрооборудование и системы впрыска для грузовиков',
    },
    {
        name: 'ZF',
        color: '#1A5BA5',
        description: 'Трансмиссии, мосты и системы подвески',
    },
    {
        name: 'VOLVO',
        color: '#003057',
        description: 'Оригинальные запчасти для грузовых автомобилей Volvo',
    },
    {
        name: 'SCANIA',
        color: '#E31E24',
        description: 'Запчасти и расходники для грузовиков Scania',
    },
];

export function BrandLogos() {
    return (
        <section className="py-12" style={{backgroundColor: '#F5F7F9', marginBottom: 40}}>
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-[#2C3E50] mb-8">Мировые производители</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {brands.map((brand) => (
                        <a
                            key={brand.name}
                            href="#"
                            className="bg-white flex flex-col items-center text-center p-6 shadow-sm hover:shadow-md transition-shadow"
                            style={{borderRadius: 8}}
                        >
                            <div className="h-16 flex items-center justify-center mb-3">
                                <span
                                    className="font-black text-3xl tracking-tight leading-none"
                                    style={{color: brand.color}}
                                >
                                    {brand.name}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed">{brand.description}</p>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
